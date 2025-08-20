import {cache as reactCache} from 'react';
import { unstable_cache as nextCache } from 'next/cache';


export function cashe(cb :any , keyParts :){
    return nextCache(reactCache(cb) , )
}