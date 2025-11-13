// src/services/AdminService.js

class AdminService {
  static getAllAdmins() {
    const data = localStorage.getItem("admins");
    return data ? JSON.parse(data) : [];
  }

  static addAdmin(admin) {
    const admins = this.getAllAdmins();
    admins.push(admin);
    localStorage.setItem("admins", JSON.stringify(admins));
  }

  static getAdminById(id) {
    const admins = this.getAllAdmins();
    return admins.find((a) => a.id === id);
  }

  static updateAdmin(updatedAdmin) {
    const admins = this.getAllAdmins().map((admin) =>
      admin.id === updatedAdmin.id ? updatedAdmin : admin
    );
    localStorage.setItem("admins", JSON.stringify(admins));
  }

  static deleteAdmin(id) {
    const admins = this.getAllAdmins().filter((admin) => admin.id !== id);
    localStorage.setItem("admins", JSON.stringify(admins));
  }
}

export default AdminService;
