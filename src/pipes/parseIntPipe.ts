import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class RequiredPipe implements PipeTransform {
  transform(value: any) {
    if (!value) {
      throw new BadRequestException('validation failed: value is required');
    }
    return value;
  }
}
