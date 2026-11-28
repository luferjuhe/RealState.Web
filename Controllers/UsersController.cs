using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RealState.Web.Services;
using RealState.Web.ViewModels;

namespace RealState.Web.Controllers
{
    public class UsersController(IUsersService svc) : Controller
    {
        public async Task<ActionResult> Index()
        {
            FilterAndPageUsersViewModel model = await svc.GetUsersAsync(new UsersFilterViewModel());
            return View(model);
        }

        // GET: UsersController/Details/5
        public ActionResult Details(int id)
        {
            return View();
        }

        // GET: UsersController/Create
        public ActionResult Add()
        {
            return View();
        }

        // POST: UsersController/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<ActionResult> Add(UserViewModel vm)
        {
            await svc.AddUserAsync(vm);

            return RedirectToAction("Index");
        }

        // GET: UsersController/Edit/5
        public async Task<ActionResult> Edit(int id)
        {
            UserViewModel user = await svc.GetUserById(id);

            return View(user);
        }

        // POST: UsersController/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<ActionResult> Edit(UserViewModel vm)
        {
            await svc.UpdateUserAsync(vm);

            return RedirectToAction("Index");
        }

        // GET: UsersController/Delete/5
        //public async Task<ActionResult> Delete(int id)
        //{
        //    await svc.DeleteUserAsync(id);

        //    return RedirectToAction("Index");
        //}

        // POST: UsersController/Delete/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<ActionResult> Delete(int id)
        {
            await svc.DeleteUserAsync(id);

            return RedirectToAction("Index");
        }
    }
}
