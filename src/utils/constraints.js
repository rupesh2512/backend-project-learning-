export const userRoleEnum = {
    ADMIN: "ADMIN",
    USER: "USER",
    PROJECT_ADMIN: "PROJECT_ADMIN",
    MEMBER: "MEMBER"
}

export const AvailableUserRoles = Object.values(userRoleEnum);

export const taskStatusEnum = {
    OPEN: "OPEN",
    IN_PROGRESS: "IN_PROGRESS",
    COMPLETED: "COMPLETED",
    TODO: "TODO"
}

export const AvailableTaskStatus = Object.values(taskStatusEnum);