import { CustomScalar, Scalar } from '@nestjs/graphql';
import { Kind, ValueNode } from 'graphql';

@Scalar('Date')
export class DateScalar implements CustomScalar<number, Date> {
  description = 'Date custom scalar type';

  // client sends data to the server with variables
  parseValue(value: number): Date {
    return new Date(value);
  }

  // executed when sending data to the client
  serialize(value: Date): number {
    console.log('serialize', value);
    return value.getTime();
  }

  // value from the client
  parseLiteral(ast: ValueNode): Date {
    if (ast.kind === Kind.INT) {
      return new Date(ast.value);
    }
    return null;
  }
}
