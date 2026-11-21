using AutoMapper;
using RealState.Data;
using RealState.Web.ViewModels;

namespace RealState.Web.Services
{
    public interface IRolesService
    {
        Task<RoleViewModel> GetRolAsync();

    }
    public class RolesService(RealStateContext ctx, IMapper mapper) : IRolesService
    {
        public async Task<RoleViewModel> GetRolAsync() =>
            mapper.Map<RoleViewModel>(ctx.Roles.FirstOrDefault());
    }
}
