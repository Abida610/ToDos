import { Inject,Injectable } from '@nestjs/common';

@Injectable()
export class TestService {
  constructor(
    @Inject('UUID_GENERATOR') private readonly uuid: () => string,
  ) {}

  create(): string {
    return this.uuid();
  }
}
