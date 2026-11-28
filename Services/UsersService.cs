using AutoMapper;
using Microsoft.AspNetCore.Mvc.Infrastructure;
using Microsoft.EntityFrameworkCore;
using RealState.Data;
using RealState.Data.Entities;
using RealState.Web.ViewModels;

namespace RealState.Web.Services
{
    public interface IUsersService
    {
        Task<FilterAndPageUsersViewModel> GetUsersAsync(UsersFilterViewModel filter);
        Task<User> GetUserByEmail(string email);
        Task<UserViewModel> GetUserById(int userId);
        Task AddUserAsync(UserViewModel vm);
        Task UpdateUserAsync(UserViewModel vm);
        Task DeleteUserAsync(int userId);
    }

    public class UsersService(RealStateContext ctx, IMapper mapper) : IUsersService
    {
        public async Task AddUserAsync(UserViewModel vm)
        {
            User user = new()
            {
                Name = vm.Name,
                UserName = vm.UserName,
                Password = vm.Password,
                CreationDate = DateTime.Now,
                Email = vm.Email,
                CreationUserId = vm.CreationUserId
            };

            ctx.Add(user);
            await ctx.SaveChangesAsync();
        }

        public async Task DeleteUserAsync(int userId)
        {
            User? user = await ctx.Users.FirstOrDefaultAsync(u => u.UserId == userId);
            if (user != null)
            {
                user.InactiveDate = DateTime.Now;

                await ctx.SaveChangesAsync();
            }
        }

        public async Task<User> GetUserByEmail(string email) =>
            await ctx.Users.FirstOrDefaultAsync(u => u.UserName == email);

        public async Task<UserViewModel> GetUserById(int userId) =>
            mapper.Map<UserViewModel>(await ctx.Users.FirstOrDefaultAsync(u => u.UserId == userId));

        public async Task<FilterAndPageUsersViewModel> GetUsersAsync(UsersFilterViewModel filter)
        {
            FilterAndPageUsersViewModel model = new();
            IQueryable<User> users = ctx.Users.AsQueryable();
            if (!string.IsNullOrEmpty(filter.KeyWords))
            {
                foreach (string keyword in filter.KeyWords.Split(' ', StringSplitOptions.RemoveEmptyEntries))
                {
                    users = users.Where(u => u.Name.Contains(keyword) || u.UserName.Contains(keyword));
                }
            }

            users = users.Where(u => u.InactiveDate == null);

            model.Users = mapper.Map<List<UserViewModel>>(await users.ToListAsync());

            return model;
        }

        public async Task UpdateUserAsync(UserViewModel vm)
        {
            User? user = await ctx.Users.FirstOrDefaultAsync(u => u.UserId == vm.UserId);

            if (user != null)
            {
                user.Name = vm.Name;
                user.UserName = vm.UserName;
                user.Password = vm.Password;
                user.InactiveDate = vm.InactiveDate;
                user.Email = vm.Email;

                await ctx.SaveChangesAsync();
            }
        }
    }
}
