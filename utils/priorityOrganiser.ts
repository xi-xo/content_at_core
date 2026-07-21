export const priorityOrganiser = (priority: string) => {
    const userPrivilege = priority
    switch (userPrivilege) {
        case "admin": {
            return 'admin';
            break;
        }
        case "premium": {
            return 'premium';
            break;
        }
        case "free": {
            return 'free';
            break;
        }
    }
    return userPrivilege;
}