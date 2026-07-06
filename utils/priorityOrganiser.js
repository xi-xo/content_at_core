export const priorityOrganiser = (priority) => {
    const userPrivilege = priority
    switch (userPrivilege) {
        case 'admin': {
            return 1;
            break;
        }
        case 'premium': {
            return 2;
            break;
        }
        case 'free': {
            return 3;
            break;
        }
    }
    return userPrivilege;
}