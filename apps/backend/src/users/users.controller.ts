import { Controller } from '@nestjs/common';
import { tsRestHandler, TsRestHandler } from '@ts-rest/nest';
import { contract } from '@contract-based-dev/contract';

@Controller()
export class UsersController {
  @TsRestHandler(contract.users.getAll)
  getAll() {
    return tsRestHandler(contract.users.getAll, async () => {
      return { status: 200, body: [{ id: 1 }, { id: 2 }] };
    });
  }
}
