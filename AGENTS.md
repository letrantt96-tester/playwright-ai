# AGENTS.md — Quy tắc chung repo playwright-ai

## 1. Dự án
- Code automation (Playwright Test, TypeScript) cho shop WooCommerce của khoá học. Spec, test case, bug và evidence chụp tay nằm ở repo `../qa-agent`: đọc `../qa-agent/AGENTS.md` để biết hệ thống cần test, 2 môi trường và quy tắc an toàn.
- Môi trường mặc định: Dev. Đổi bằng `BASE_URL` trong `.env` (mẫu ở `.env.example`). Trên Prod chỉ chạy test chỉ xem, không tạo dữ liệu.

## 2. Nguyên tắc làm việc
- Trả lời bằng tiếng Việt; code, tên file và commit viết bằng tiếng Anh.
- Mỗi test code theo một test case có sẵn (mã `ECOM-n` của khoá học, hoặc `<MÃ>-TC-NN` trong `../qa-agent/test-cases/`). Bước và kết quả mong đợi lấy từ test case, không tự đoán; test case thiếu bước hay kết quả mong đợi chưa rõ thì hỏi lại.
- Được nhờ tạo hoặc sửa test thì chỉ viết code, không tự chạy test (kể cả chạy ẩn, chạy thử) và không chụp evidence; chỉ chạy khi người dùng bảo. Được mở trang để xem locator. Khi bàn giao, ghi rõ "chưa chạy thử" kèm lệnh chạy.
- Chỉ báo PASS/FAIL sau khi đã chạy test, kèm kết quả chạy và report. Sau mỗi lần chạy test theo yêu cầu, luôn chụp evidence cho từng test case đã chạy bằng skill [get-evidence](../qa-agent/.agents/skills/get-evidence/SKILL.md) (chạy từ `../qa-agent`), lưu ở `../qa-agent/evidence/`; ảnh Playwright tự chụp không thay thế.

## 3. Viết test
- File `tests/<mã test case>-<feature>.spec.ts`, ví dụ `tests/ecom-1-homepage.spec.ts`. Tên test bắt đầu bằng mã test case: `test('ECOM-1: ...')`.
- Mở trang bằng đường dẫn tương đối theo `baseURL` (`page.goto('/')`), không ghi cứng domain.
- Locator ưu tiên `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`; chỉ dùng CSS/XPath khi không còn cách khác.
- Assertion web-first (`await expect(...).toBeVisible()`, `toHaveText`, `toHaveURL`), không dùng `waitForTimeout`.
- Giao diện trộn tiếng Việt và tiếng Anh: kiểm tra đúng chữ đang hiển thị, không tự dịch. Không ghi cứng dữ liệu dễ đổi (giá, ID, danh sách sản phẩm).

## 4. An toàn khi test
- Không thanh toán thật, không nhập thẻ thật. Tài khoản, mật khẩu để trong `.env`. Dữ liệu tự tạo đặt tiền tố `qa-`, chỉ tạo trên Dev.

## 5. Chạy test
- `npm test` (chạy ẩn), `npm run test:headed` (thấy trình duyệt), `npm run test:ui` (chế độ UI), `npm run report` (mở HTML report).
- Mỗi test có ảnh chụp trong report; test lỗi có thêm trace và video. Kết quả nằm ở `playwright-report/`, `test-results/` (không commit).
