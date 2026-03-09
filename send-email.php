<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {

  $data = json_decode(file_get_contents("php://input"), true);

  $to = "sanatanjyotishlive@gmail.com";
  $subject = "New Puja Booking Received";

  $message = "
New Puja Booking

Puja: {$data['puja']}
Name: {$data['name']}
Gotra: {$data['gotra']}
Mobile: {$data['phone']}
Amount: ₹{$data['amount']}
Payment ID: {$data['payment_id']}
";

  $headers = "From: Sanatan Jyotish <no-reply@sanatanjyotish.com>";

  mail($to, $subject, $message, $headers);

  echo json_encode(["status" => "success"]);
}
