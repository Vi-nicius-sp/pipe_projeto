import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'media',
})
export class MediaPipe implements PipeTransform {
  transform(objeto: any, ): number {
    return (objeto.m1 + objeto.m2 + objeto.m3 + objeto.m4 + objeto.m5 + objeto.m6) / 6;
  }
}
