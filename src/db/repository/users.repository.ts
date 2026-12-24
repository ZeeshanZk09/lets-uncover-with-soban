import {
  eq,
  and,
  desc,
  count,
  like,
  or,
} from "drizzle-orm";
import { db } from "@/db/index";
import {
  appUsers,
  roles,
  userRoles,
  type NewAppUser,
  type AppUser,
} from "@/db/schema/app";

/**
 * User repository — identity domain data access.
 *
 * ARCHITECTURE.md §5.4 Query Responsibilities:
 * - Queries responsible for reading application data
 * - Enforce appropriate access boundaries
 */

export type UserWithRoles = AppUser & { roles: string[] };

export const userRepository = {
  async findById(id: number): Promise<UserWithRoles | null> {
    const [user] = await db
      .select()
      .from(appUsers)
      .where(eq(appUsers.id, id))
      .limit(1);
    if (!user) return null;
    return { ...user, roles: await this.getRoleNames(id) };
  },

  async findByEmail(email: string): Promise<UserWithRoles | null> {
    const [user] = await db
      .select()
      .from(appUsers)
      .where(eq(appUsers.email, email))
      .limit(1);
    if (!user) return null;
    return { ...user, roles: await this.getRoleNames(user.id) };
  },

  async create(data: NewAppUser): Promise<AppUser> {
    const [{ id }] = await db.insert(appUsers).values(data).$returningId();
    const [user] = await db
      .select()
      .from(appUsers)
      .where(eq(appUsers.id, id))
      .limit(1);
    if (!user) throw new Error("Failed to create user");
    return user;
  },

  async update(
    id: number,
    data: Partial<AppUser>
  ): Promise<AppUser | null> {
    await db
      .update(appUsers)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(appUsers.id, id));
    return this.findById(id);
  },

  async delete(id: number): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;
    await db.delete(appUsers).where(eq(appUsers.id, id));
    return true;
  },

  async list({
    page = 1,
    pageSize = 10,
    search,
    role,
    status,
  }: {
    page?: number;
    pageSize?: number;
    search?: string;
    role?: string;
    status?: string;
  } = {}): Promise<{ users: UserWithRoles[]; total: number }> {
    const offset = (page - 1) * pageSize;
    const conditions = [];

    if (search) {
      conditions.push(
        or(
          like(appUsers.email, `%${search}%`),
          like(appUsers.fullName, `%${search}%`)
        )
      );
    }
    if (role) conditions.push(eq(appUsers.role, role));
    if (status) conditions.push(eq(appUsers.status, status));

    const where = conditions.length ? and(...conditions) : undefined;

    const [users, [{ total }]] = await Promise.all([
      db
        .select()
        .from(appUsers)
        .where(where)
        .orderBy(desc(appUsers.createdAt))
        .limit(pageSize)
        .offset(offset),
      db.select({ total: count() }).from(appUsers).where(where),
    ]);

    const usersWithRoles = await Promise.all(
      users.map((u) => this.findById(u.id))
    );

    return {
      users: usersWithRoles.filter(
        (u): u is UserWithRoles => u !== null
      ),
      total: Number(total),
    };
  },

  async getRoleNames(userId: number): Promise<string[]> {
    const rows = await db
      .select({ name: roles.name })
      .from(userRoles)
      .innerJoin(roles, eq(userRoles.roleId, roles.id))
      .where(eq(userRoles.userId, userId));
    return rows.map((r) => r.name);
  },

  async assignRole(userId: number, roleName: string): Promise<void> {
    const [role] = await db
      .select({ id: roles.id })
      .from(roles)
      .where(eq(roles.name, roleName))
      .limit(1);
    if (!role) throw new Error(`Role "${roleName}" not found`);
    await db.insert(userRoles).values({ userId, roleId: role.id });
  },

  async removeRole(userId: number, roleName: string): Promise<void> {
    const [role] = await db
      .select({ id: roles.id })
      .from(roles)
      .where(eq(roles.name, roleName))
      .limit(1);
    if (!role) return;
    await db
      .delete(userRoles)
      .where(
        and(eq(userRoles.userId, userId), eq(userRoles.roleId, role.id))
      );
  },
};
