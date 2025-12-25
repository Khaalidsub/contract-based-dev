import { initContract } from '@ts-rest/core';
import { z } from 'zod';

const c = initContract();

const userContract = c.router({
  getAll: {
    method: 'GET',
    path: '/',
    responses: {
      200: z.array(
        z.object({
          id: z.number(),
        }),
      ),
    },
  },

  getById: {
    method: 'GET',
    path: '/:id',
    params: z.object({
      id: z.string(),
    }),
    responses: {
      200: z.object({
        id: z.number(),
      }),
      404: z.object({
        message: z.string(),
      }),
    },
  },
});

export const contract = c.router({
  users: userContract,
});

export type Contract = typeof contract;
