namespace RealState.Web.ViewModels
{
    public class RoleViewModel
    {
        public int RoleId { get; set; }
        public string Name { get; set; } = string.Empty;
        public DateTime? InactiveDate { get; set; }
        public DateTime CreationDate { get; set; }
        public int CreationUserId { get; set; }
    }
}
