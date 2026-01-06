export class UserEntity {
    id: string;
    username: string;
    name: string;
    lastName: string;
    email: string;
    password: string;
    isActive: boolean;
    branchId: string;
    roleId: string;
    createdAt: Date;
    updatedAt: Date | null;

    constructor(
        id: string,
        username: string,
        name: string,
        lastName: string,
        email: string,
        password: string,
        isActive: boolean,
        branchId: string,
        roleId: string,
        createdAt: Date,
        updatedAt: Date | null,
    ) {
        this.id = id;
        this.username = username;
        this.name = name;
        this.lastName = lastName;
        this.email = email;
        this.password = password;
        this.isActive = isActive;
        this.branchId = branchId;
        this.roleId = roleId;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
