import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sort',
  standalone: true,
  pure:false
  // dont cache and re render again
})
export class SortPipe implements PipeTransform {

  transform(value:string[]|number[],direction : 'asc' | 'desc' = 'asc'){
    const sorted = [...value]
    sorted.sort((a,b)=>{
      if(direction === 'asc'){
        return a > b ? 1 : -1;
      }else{
        return a> b ? -1 : 1
      }
    })
    return sorted
  }

}
