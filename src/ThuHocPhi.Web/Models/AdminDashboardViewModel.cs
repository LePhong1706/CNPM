namespace ThuHocPhi.Web.Models;

public class AdminDashboardViewModel
{
    public decimal TongThuThang { get; set; }
    public double PhanTramTangTruong { get; set; }
    public decimal CongNoConLai { get; set; }
    public int SoGiaoDichChoDoiSoat { get; set; }
    public int SoThongBaoDaPhatHanh { get; set; }
    
    // Danh sách việc cần làm (có thể mở rộng thêm)
    public List<string> ViecCanLam { get; set; } = new();
}