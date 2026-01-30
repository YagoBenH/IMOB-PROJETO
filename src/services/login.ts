'use server'

import { LoginCredentials } from '@/@Type/login';
import { ServerActionResponse } from '@/@Type/server-action';

export async function loginUser(dto: LoginCredentials): Promise<ServerActionResponse<{ redirectTo: string }>> {
   
  const response = await fetch(`${process.env.API_URL}/user/me`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
    },
    body: JSON.stringify(dto),
  });

  const body = await response.json();

  if (!response.ok) {
    return { success: false, error: body.message || "Erro ao obter usuários" };
  }

  return { success: true, data: body };

}