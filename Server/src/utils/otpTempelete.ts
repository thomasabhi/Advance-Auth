export const otpEmailTemplate = (otp: string, email: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>OTP Verification</title>
</head>
<body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,sans-serif;">
  <table width="100%">
    <tr>
      <td align="center" style="padding:30px;">
        <table width="600" style="background:#fff;border-radius:8px;box-shadow:0 4px 10px rgba(0,0,0,0.1);">
          
          <tr>
            <td style="background:#2563eb;color:#fff;padding:20px;text-align:center;border-radius:8px 8px 0 0;">
              <h2 style="margin:0;">🔐 OTP Verification</h2>
            </td>
          </tr>

          <tr>
            <td style="padding:30px;color:#333;">
              <p>Hello,</p>
              <p>Your OTP for <strong>${email}</strong> is:</p>

              <div style="text-align:center;margin:30px 0;">
                <span style="
                  font-size:28px;
                  font-weight:bold;
                  letter-spacing:6px;
                  padding:15px 30px;
                  background:#f1f5f9;
                  border-radius:6px;
                  color:#2563eb;">
                  ${otp}
                </span>
              </div>

              <p>This OTP is valid for <strong>10 minutes</strong>.</p>
              <p style="color:#888;font-size:14px;">
                If you didn’t request this, ignore this email.
              </p>
            </td>
          </tr>

          <tr>
            <td style="background:#f8fafc;padding:15px;text-align:center;font-size:12px;color:#777;border-radius:0 0 8px 8px;">
              © ${new Date().getFullYear()} Security Team
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
