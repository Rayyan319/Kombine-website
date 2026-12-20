<?php
// Contact form handler for Hostinger (works on any PHP plan).
// Receives both site forms, validates, saves the lead, and emails it.

// ---- SETTINGS: change these ----
$MAIL_TO   = 'rayyan@kombine.pk';          // where leads are sent
$MAIL_FROM = 'info@kombine.pk';       // must be an address on YOUR domain, or Hostinger may block it
$MAX_PER_WINDOW = 5;                      // submissions per IP
$WINDOW_SECONDS = 900;                    // 15 minutes
// --------------------------------

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($code, $payload) {
    http_response_code($code);
    echo json_encode($payload);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Honeypot: real users never fill this hidden field
if (!empty($_POST['website'])) {
    respond(200, ['ok' => true]);
}

function clean($v, $max) {
    $v = is_string($v) ? $v : '';
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $v);
    return mb_substr(trim($v), 0, $max);
}

// Strip anything that could inject extra mail headers
function header_safe($v) {
    return trim(preg_replace('/[\r\n]+/', ' ', $v));
}

$name    = clean($_POST['name']    ?? '', 100);
$email   = clean($_POST['email']   ?? '', 150);
$company = clean($_POST['company'] ?? '', 150);
$service = clean($_POST['service'] ?? '', 50);
$message = clean($_POST['message'] ?? '', 3000);

$allowed = ['social-media','creative-content','paid-advertising','ai-automation',
            'marketing-growth','brand-web','content-social','lead-generation',
            'product-marketing','other',''];

$errors = [];
if (mb_strlen($name) < 2) $errors[] = 'Please enter your name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Please enter a valid email address.';
if (!in_array($service, $allowed, true)) $errors[] = 'Please choose a valid service.';
if (mb_strlen($message) < 10) $errors[] = 'Please tell us a little more about your project.';
if ($errors) respond(400, ['ok' => false, 'errors' => $errors]);

// Storage folder (protected by api/data/.htaccess)
$dir = __DIR__ . '/data';
if (!is_dir($dir)) {
    mkdir($dir, 0755, true);
}
if (!file_exists($dir . '/.htaccess')) {
    file_put_contents($dir . '/.htaccess', "Require all denied\nDeny from all\n");
}

// Simple per-IP rate limit
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = $dir . '/rate.json';
$now = time();
$rate = file_exists($rateFile) ? (json_decode(file_get_contents($rateFile), true) ?: []) : [];
foreach ($rate as $k => $times) {
    $rate[$k] = array_values(array_filter($times, fn($t) => $now - $t < $WINDOW_SECONDS));
    if (!$rate[$k]) unset($rate[$k]);
}
$rate[$ip] = $rate[$ip] ?? [];
if (count($rate[$ip]) >= $MAX_PER_WINDOW) {
    respond(429, ['ok' => false, 'error' => 'Too many requests. Please try again later.']);
}
$rate[$ip][] = $now;
file_put_contents($rateFile, json_encode($rate), LOCK_EX);

// Save the lead first so it is never lost
$record = [
    'name' => $name, 'email' => $email, 'company' => $company,
    'service' => $service, 'message' => $message,
    'receivedAt' => date('c'), 'ip' => $ip,
];
file_put_contents($dir . '/leads.jsonl', json_encode($record) . "\n", FILE_APPEND | LOCK_EX);

// Email it
$subject = 'New enquiry from ' . header_safe($name) . ($company ? ' (' . header_safe($company) . ')' : '');
$body = "Name: $name\nEmail: $email\nCompany: " . ($company ?: '-') .
        "\nService: " . ($service ?: '-') . "\n\n$message\n";
$headers = [
    'From: Kombine Website <' . $MAIL_FROM . '>',
    'Reply-To: ' . header_safe($email),
    'Content-Type: text/plain; charset=UTF-8',
];
$sent = @mail($MAIL_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));
if (!$sent) {
    error_log('Kombine contact: mail() failed, lead saved to disk.');
}

respond(200, ['ok' => true]);
