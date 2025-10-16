export const claimReq = {
  adminOnly: (c: any) => c.role == 'Admin',
  adminOrTeacher: (c: any) => c.role == 'Admin' || c.role == 'Teacher',
  hasLibraryId: (c: any) => 'libraryID' in c,
  femaleAndTeacher: (c: any) => c.role == 'Female' || c.role == 'Teacher',
  femaleAndBelow10: (c: any) => c.role == 'Female' || parseInt(c.age) < 10,
  students: (c: any) => c.role == 'Student',
};
