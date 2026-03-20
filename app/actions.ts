"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createSession,
  createUser,
  destroySession,
  findUserByEmail,
  requireAdmin,
  requireUser,
  validatePassword,
  verifyPassword,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function parseString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

function fail(path: string, message: string): never {
  const encoded = encodeURIComponent(message);
  redirect(`${path}?error=${encoded}`);
}

function parsePrice(value: string): number | null {
  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed) || parsed <= 0) {
    return null;
  }

  return parsed;
}

function isValidContactUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function registerAction(formData: FormData): Promise<void> {
  const name = parseString(formData.get("name"));
  const email = parseString(formData.get("email")).toLowerCase();
  const password = parseString(formData.get("password"));

  if (!name) {
    fail("/register", "Введите ник.");
  }

  if (!email || !email.includes("@")) {
    fail("/register", "Введите корректный email.");
  }

  if (!validatePassword(password)) {
    fail("/register", "Пароль должен быть не короче 6 символов.");
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    fail("/register", "Пользователь с таким email уже существует.");
  }

  const user = await createUser({ name, email, password });
  await createSession(user.id);
  redirect("/offers");
}

export async function loginAction(formData: FormData): Promise<void> {
  const email = parseString(formData.get("email")).toLowerCase();
  const password = parseString(formData.get("password"));

  if (!email || !password) {
    fail("/login", "Введите email и пароль.");
  }

  const user = await findUserByEmail(email);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    fail("/login", "Неверный email или пароль.");
  }

  await createSession(user.id);
  redirect("/offers");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/");
}

export async function updateProfileAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const name = parseString(formData.get("name"));

  if (name.length < 2 || name.length > 40) {
    fail("/profile", "Ник должен быть от 2 до 40 символов.");
  }

  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      name,
    },
  });

  revalidatePath("/offers");
  revalidatePath("/profile");
  const success = encodeURIComponent("Ник обновлен");
  redirect(`/profile?success=${success}`);
}

export async function upsertOfferAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const description = parseString(formData.get("description"));
  const mmr = parseString(formData.get("mmr"));
  const priceInput = parseString(formData.get("price"));
  const contactUrl = parseString(formData.get("contactUrl"));
  const price = parsePrice(priceInput);

  if (!description || description.length < 10) {
    fail("/offers/new", "Описание должно быть минимум 10 символов.");
  }

  if (!mmr) {
    fail("/offers/new", "Укажите ваш MMR или звание.");
  }

  if (!price) {
    fail("/offers/new", "Стоимость должна быть положительным числом.");
  }

  if (!isValidContactUrl(contactUrl)) {
    fail("/offers/new", "Ссылка для связи должна начинаться с http:// или https://");
  }

  await prisma.boostOffer.upsert({
    where: {
      userId: user.id,
    },
    update: {
      description,
      mmr,
      price,
      contactUrl,
    },
    create: {
      description,
      mmr,
      price,
      contactUrl,
      userId: user.id,
    },
  });

  revalidatePath("/offers");
  redirect("/offers");
}

export async function adminUpdateUserAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const userId = parseString(formData.get("userId"));
  const name = parseString(formData.get("name"));
  const email = parseString(formData.get("email")).toLowerCase();

  if (!userId) {
    fail("/admin", "Некорректный пользователь.");
  }

  if (name.length < 2 || name.length > 40) {
    fail("/admin", "Ник должен быть от 2 до 40 символов.");
  }

  if (!email || !email.includes("@")) {
    fail("/admin", "Введите корректный email.");
  }

  try {
    await prisma.user.update({
      where: { id: userId },
      data: {
        name,
        email,
      },
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "P2002"
    ) {
      fail("/admin", "Такой email уже занят.");
    }

    throw error;
  }

  revalidatePath("/admin");
  revalidatePath("/offers");
  revalidatePath("/profile");
  const success = encodeURIComponent("Пользователь обновлен");
  redirect(`/admin?success=${success}`);
}

export async function adminUpsertOfferAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const userId = parseString(formData.get("userId"));
  const description = parseString(formData.get("description"));
  const mmr = parseString(formData.get("mmr"));
  const priceInput = parseString(formData.get("price"));
  const contactUrl = parseString(formData.get("contactUrl"));
  const price = parsePrice(priceInput);

  if (!userId) {
    fail("/admin", "Некорректный пользователь.");
  }

  if (!description || description.length < 10) {
    fail("/admin", "Описание должно быть минимум 10 символов.");
  }

  if (!mmr) {
    fail("/admin", "Укажите MMR или звание.");
  }

  if (!price) {
    fail("/admin", "Стоимость должна быть положительным числом.");
  }

  if (!isValidContactUrl(contactUrl)) {
    fail("/admin", "Ссылка должна начинаться с http:// или https://");
  }

  const targetUser = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true },
  });

  if (!targetUser) {
    fail("/admin", "Пользователь не найден.");
  }

  await prisma.boostOffer.upsert({
    where: { userId },
    update: {
      description,
      mmr,
      price,
      contactUrl,
    },
    create: {
      userId,
      description,
      mmr,
      price,
      contactUrl,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/offers");
  const success = encodeURIComponent("Анкета обновлена");
  redirect(`/admin?success=${success}`);
}
