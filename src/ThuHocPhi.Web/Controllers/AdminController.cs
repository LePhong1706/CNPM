    using Microsoft.AspNetCore.Authorization;
    using Microsoft.AspNetCore.Mvc;
    using Microsoft.EntityFrameworkCore;
    using ThuHocPhi.Infrastructure.Data;
    using ThuHocPhi.Web.Models;
    namespace ThuHocPhi.Web.Controllers;

    [Authorize(Roles = "Administrator")]
    public sealed class AdminController : Controller
    {
        private readonly ThuHocPhiDbContext _context;

    public AdminController(ThuHocPhiDbContext context)
    {
        _context = context;
    }

    public async Task<IActionResult> Index()
    {
        // 1. Tính tổng thu (Lấy từ bảng GiaoDich - cột SoTien chắc chắn có)
        var tongThu = await _context.GiaoDich.SumAsync(x => x.SoTien);

        // 2. Tính tổng công nợ còn lại (Lấy từ bảng CongNo - cột ConNo có computed sql)
        var tongCongNo = await _context.CongNo.SumAsync(x => x.ConNo);

        // 3. Đếm số giao dịch (Lấy tổng số bản ghi trong bảng GiaoDich)
        var tongSoGiaoDich = await _context.GiaoDich.CountAsync();

        // 4. Đếm số thông báo học phí (Bảng ThongBaoHocPhi)
        var soThongBao = await _context.ThongBaoHocPhi.CountAsync();

        var viewModel = new AdminDashboardViewModel
        {
            TongThuThang = tongThu,
            PhanTramTangTruong = 0, // Tạm để 0 vì chưa có cột ngày để so sánh
            CongNoConLai = tongCongNo,
            SoGiaoDichChoDoiSoat = tongSoGiaoDich, // Đếm tạm tổng giao dịch
            SoThongBaoDaPhatHanh = soThongBao,
            ViecCanLam = new List<string>
            {
                "Kiểm tra danh sách công nợ sinh viên.",
                "Đối soát dữ liệu từ bảng DoiSoatGiaoDich.",
                "Cập nhật biểu phí mới cho học kỳ."
            }
        };

        return View(viewModel);
    }
        public IActionResult QuanLyNguoiDung()
        {
            return View();
        }

        public IActionResult BieuPhi()
        {
            return View();
        }

        public IActionResult ThongBaoHocPhi()
        {
            return View();
        }

        public IActionResult MienGiamHocBong()
        {
            return View();
        }

        public IActionResult DoiSoatGiaoDich()
        {
            return View();
        }

        public IActionResult BaoCao()
        {
            return View();
        }
    }
