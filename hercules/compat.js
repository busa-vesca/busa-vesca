
  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
    return uint8Array;
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1024, "KRVETm6D+aLA3TT10Vcn/EGQQzyZlWLbYcW73qtjUf4=");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }
      
  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }
      
  function wasm2js_scratch_load_f64() {
    return f64ScratchView[0];
  }
      
  function wasm2js_scratch_store_f64(value) {
    f64ScratchView[0] = value;
  }
      
  function wasm2js_scratch_store_f32(value) {
    f32ScratchView[2] = value;
  }
      
  function wasm2js_memory_fill(dest, value, size) {
    dest = dest >>> 0;
    size = size >>> 0;
    if (dest + size > bufferView.length) throw "trap: invalid memory.fill";
    bufferView.fill(value, dest, dest + size);
  }
      
function asmFunc(imports) {
 var buffer = new ArrayBuffer(117440512);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 0;
 var global$1 = 0;
 var global$2 = Math_fround(0.0);
 var global$3 = Math_fround(0.0);
 var global$4 = Math_fround(0.0);
 var global$5 = Math_fround(0.0);
 var global$6 = Math_fround(0.0);
 var global$7 = Math_fround(0.0);
 var global$8 = Math_fround(0.0);
 var global$9 = Math_fround(0.0);
 var global$10 = Math_fround(0.0);
 var global$11 = Math_fround(0.0);
 var global$12 = 0.0;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3 = 0.0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8 = 0, $9 = 0, $10 = 0.0, $11 = 0, $12 = 0, $13 = 0, $14 = 0, $15 = 0;
  $2_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  $11 = $2_1 >>> 31 | 0;
  block : {
   $7 = $2_1 & 2147483647;
   if ($7 >>> 0 <= 1061752794) {
    if ($7 >>> 0 < 964689920) {
     return $0_1
    }
    $1_1 = +$0_1;
    $3 = $1_1 * $1_1;
    $10 = $3 * $1_1;
    break block;
   }
   if ($7 >>> 0 <= 1081824209) {
    if ($7 >>> 0 <= 1075235811) {
     if ($11) {
      $1_1 = +$0_1 + 1.5707963267948966;
      $1_1 = $1_1 * $1_1;
      $3 = $1_1 * $1_1;
      $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $3 * .04166662332373906 + $3 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
     } else {
      $1_1 = +$0_1 + -1.5707963267948966;
      $1_1 = $1_1 * $1_1;
      $3 = $1_1 * $1_1;
      $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $3 * .04166662332373906 + $3 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
     }
     return $0_1;
    }
    $1_1 = +$0_1;
    $1_1 = -($11 ? $1_1 + 3.141592653589793 : $1_1 + -3.141592653589793);
    $3 = $1_1 * $1_1;
    $10 = $3 * $1_1;
    break block;
   }
   if ($7 >>> 0 <= 1088565717) {
    if ($7 >>> 0 <= 1085271519) {
     if ($11) {
      $1_1 = +$0_1 + 4.71238898038469;
      $1_1 = $1_1 * $1_1;
      $3 = $1_1 * $1_1;
      $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $3 * .04166662332373906 + $3 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
     } else {
      $1_1 = +$0_1 + -4.71238898038469;
      $1_1 = $1_1 * $1_1;
      $3 = $1_1 * $1_1;
      $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $3 * .04166662332373906 + $3 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
     }
     return $0_1;
    }
    $1_1 = +$0_1;
    $1_1 = $11 ? $1_1 + 6.283185307179586 : $1_1 + -6.283185307179586;
    $3 = $1_1 * $1_1;
    $10 = $3 * $1_1;
    break block;
   }
   if ($7 >>> 0 >= 2139095040) {
    return Math_fround($0_1 - $0_1)
   }
   block1 : {
    if ($7 >>> 0 < 1305022427) {
     $3 = +$0_1;
     $1_1 = __wasm_nearest_f64($3 * .6366197723675814);
     global$12 = $3 - $1_1 * 1.5707963109016418 - $1_1 * 1.5893254773528196e-08;
     $2_1 = ~~$1_1;
     break block1;
    }
    $2_1 = ($7 >>> 23 | 0) - 152 | 0;
    $4_1 = $2_1 & 63;
    $12 = ($2_1 >> 6 << 3) + 1024 | 0;
    $2_1 = $12;
    $9 = HEAP32[$2_1 + 8 >> 2];
    $2_1 = HEAP32[$2_1 + 12 >> 2];
    wasm2js_scratch_store_f64(8.515303950216386e-20);
    $6_1 = wasm2js_scratch_load_i32(1) | 0;
    $14 = wasm2js_scratch_load_i32(0) | 0;
    $6_1 = $6_1 & 2147483647;
    wasm2js_scratch_store_f64(+$0_1);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    $6_1 = $5_1 & -2147483648 | $6_1;
    wasm2js_scratch_store_i32(0, $14 | 0);
    wasm2js_scratch_store_i32(1, $6_1 | 0);
    $1_1 = +wasm2js_scratch_load_f64();
    $7 = $7 & 8388607 | 8388608;
    $14 = 0;
    $13 = HEAP32[$12 + 4 >> 2];
    $8 = HEAP32[$12 >> 2];
    $5_1 = $4_1 & 31;
    if (($4_1 & 63) >>> 0 >= 32) {
     $6_1 = $8 << $5_1;
     $5_1 = 0;
    } else {
     $6_1 = (1 << $5_1) - 1 & $8 >>> 32 - $5_1 | $13 << $5_1;
     $5_1 = $8 << $5_1;
    }
    $15 = $5_1;
    $13 = $9;
    $8 = 64 - $4_1 | 0;
    $5_1 = $8 & 31;
    if (($8 & 63) >>> 0 >= 32) {
     $8 = 0;
     $5_1 = $2_1 >>> $5_1 | 0;
    } else {
     $8 = $2_1 >>> $5_1 | 0;
     $5_1 = ((1 << $5_1) - 1 & $2_1) << 32 - $5_1 | $13 >>> $5_1;
    }
    $13 = __wasm_i64_mul($7, $14, $15 | $5_1, $6_1 | $8);
    $15 = i64toi32_i32$HIGH_BITS;
    if ($4_1 >>> 0 > 32) {
     $8 = $9;
     $5_1 = $4_1 - 32 | 0;
     $6_1 = $5_1 & 31;
     if (($5_1 & 63) >>> 0 >= 32) {
      $2_1 = $9 << $6_1;
      $6_1 = 0;
     } else {
      $2_1 = (1 << $6_1) - 1 & $8 >>> 32 - $6_1 | $2_1 << $6_1;
      $6_1 = $8 << $6_1;
     }
     $9 = $2_1;
     $8 = $6_1;
     $6_1 = HEAP32[$12 + 20 >> 2];
     $5_1 = HEAP32[$12 + 16 >> 2];
     $2_1 = 96 - $4_1 | 0;
     $4_1 = $2_1 & 31;
     if (($2_1 & 63) >>> 0 >= 32) {
      $2_1 = 0;
      $4_1 = $6_1 >>> $4_1 | 0;
     } else {
      $2_1 = $6_1 >>> $4_1 | 0;
      $4_1 = ((1 << $4_1) - 1 & $6_1) << 32 - $4_1 | $5_1 >>> $4_1;
     }
     $4_1 = $8 | $4_1;
     $2_1 = $2_1 | $9;
    } else {
     $6_1 = 32 - $4_1 | 0;
     $4_1 = $2_1;
     $5_1 = $9;
     $9 = $6_1 & 31;
     if (($6_1 & 63) >>> 0 >= 32) {
      $2_1 = 0;
      $4_1 = $4_1 >>> $9 | 0;
     } else {
      $2_1 = $4_1 >>> $9 | 0;
      $4_1 = ((1 << $9) - 1 & $4_1) << 32 - $9 | $5_1 >>> $9;
     }
    }
    __wasm_i64_mul($4_1, $2_1, $7, $14);
    $7 = i64toi32_i32$HIGH_BITS;
    $4_1 = $7 + $13 | 0;
    $2_1 = $15;
    $7 = $4_1 >>> 0 < $7 >>> 0 ? $2_1 + 1 | 0 : $2_1;
    $2_1 = $7 << 2 | $4_1 >>> 30;
    global$12 = $1_1 * (+($4_1 << 2 >>> 0) + +($2_1 | 0) * 4294967296.0);
    $2_1 = ($7 >>> 30) + ($2_1 >>> 31) | 0;
    $2_1 = $11 ? 0 - $2_1 | 0 : $2_1;
   }
   $1_1 = global$12;
   if ($2_1 & 1) {
    $1_1 = $1_1 * $1_1;
    $3 = $1_1 * $1_1;
    $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $3 * .04166662332373906 + $3 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
   } else {
    $10 = $1_1;
    $3 = $1_1 * $1_1;
    $1_1 = $3 * $1_1;
    $0_1 = Math_fround($10 + $1_1 * ($3 * .008333329385889463 + -.16666666641626524) + $1_1 * ($3 * $3) * ($3 * 2.718311493989822e-06 + -1.9839334836096632e-04));
   }
   return $2_1 & 2 ? Math_fround(-$0_1) : $0_1;
  }
  return Math_fround($1_1 + $10 * ($3 * .008333329385889463 + -.16666666641626524) + $10 * ($3 * $3) * ($3 * 2.718311493989822e-06 + -1.9839334836096632e-04));
 }
 
 function $1($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3 = 0.0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8 = 0, $9 = 0, $10 = 0.0, $11 = 0, $12 = 0, $13 = 0, $14 = 0, $15 = 0;
  $2_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  $11 = $2_1 >>> 31 | 0;
  folding_inner0 : {
   block : {
    $7 = $2_1 & 2147483647;
    if ($7 >>> 0 <= 1061752794) {
     if ($7 >>> 0 < 964689920) {
      return Math_fround(1.0)
     }
     $1_1 = +$0_1;
     $1_1 = $1_1 * $1_1;
     $3 = $1_1 * $1_1;
     break block;
    }
    if ($7 >>> 0 <= 1081824209) {
     if ($7 >>> 0 > 1075235811) {
      $1_1 = +$0_1;
      $1_1 = $11 ? $1_1 + 3.141592653589793 : $1_1 + -3.141592653589793;
      $1_1 = $1_1 * $1_1;
      $3 = $1_1 * $1_1;
      return Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $3 * .04166662332373906 + $3 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
     } else {
      if ($11) {
       $3 = +$0_1 + 1.5707963267948966;
       $1_1 = $3 * $3;
       $10 = $1_1 * $3;
      } else {
       $3 = 1.5707963267948966 - +$0_1;
       $1_1 = $3 * $3;
       $10 = $1_1 * $3;
      }
      break folding_inner0;
     }
    }
    if ($7 >>> 0 <= 1088565717) {
     if ($7 >>> 0 > 1085271519) {
      $1_1 = +$0_1;
      $1_1 = $11 ? $1_1 + 6.283185307179586 : $1_1 + -6.283185307179586;
      $1_1 = $1_1 * $1_1;
      $3 = $1_1 * $1_1;
      break block;
     } else {
      if ($11) {
       $3 = +Math_fround(-$0_1) + -4.71238898038469;
       $1_1 = $3 * $3;
       $10 = $1_1 * $3;
      } else {
       $3 = +$0_1 + -4.71238898038469;
       $1_1 = $3 * $3;
       $10 = $1_1 * $3;
      }
      break folding_inner0;
     }
    }
    if ($7 >>> 0 >= 2139095040) {
     return Math_fround($0_1 - $0_1)
    }
    block1 : {
     if ($7 >>> 0 < 1305022427) {
      $3 = +$0_1;
      $1_1 = __wasm_nearest_f64($3 * .6366197723675814);
      global$12 = $3 - $1_1 * 1.5707963109016418 - $1_1 * 1.5893254773528196e-08;
      $2_1 = ~~$1_1;
      break block1;
     }
     $2_1 = ($7 >>> 23 | 0) - 152 | 0;
     $4_1 = $2_1 & 63;
     $12 = ($2_1 >> 6 << 3) + 1024 | 0;
     $2_1 = $12;
     $9 = HEAP32[$2_1 + 8 >> 2];
     $2_1 = HEAP32[$2_1 + 12 >> 2];
     wasm2js_scratch_store_f64(8.515303950216386e-20);
     $6_1 = wasm2js_scratch_load_i32(1) | 0;
     $14 = wasm2js_scratch_load_i32(0) | 0;
     $6_1 = $6_1 & 2147483647;
     wasm2js_scratch_store_f64(+$0_1);
     $5_1 = wasm2js_scratch_load_i32(1) | 0;
     wasm2js_scratch_load_i32(0) | 0;
     $6_1 = $5_1 & -2147483648 | $6_1;
     wasm2js_scratch_store_i32(0, $14 | 0);
     wasm2js_scratch_store_i32(1, $6_1 | 0);
     $1_1 = +wasm2js_scratch_load_f64();
     $7 = $7 & 8388607 | 8388608;
     $14 = 0;
     $13 = HEAP32[$12 + 4 >> 2];
     $8 = HEAP32[$12 >> 2];
     $5_1 = $4_1 & 31;
     if (($4_1 & 63) >>> 0 >= 32) {
      $6_1 = $8 << $5_1;
      $5_1 = 0;
     } else {
      $6_1 = (1 << $5_1) - 1 & $8 >>> 32 - $5_1 | $13 << $5_1;
      $5_1 = $8 << $5_1;
     }
     $15 = $5_1;
     $13 = $9;
     $8 = 64 - $4_1 | 0;
     $5_1 = $8 & 31;
     if (($8 & 63) >>> 0 >= 32) {
      $8 = 0;
      $5_1 = $2_1 >>> $5_1 | 0;
     } else {
      $8 = $2_1 >>> $5_1 | 0;
      $5_1 = ((1 << $5_1) - 1 & $2_1) << 32 - $5_1 | $13 >>> $5_1;
     }
     $13 = __wasm_i64_mul($7, $14, $15 | $5_1, $6_1 | $8);
     $15 = i64toi32_i32$HIGH_BITS;
     if ($4_1 >>> 0 > 32) {
      $8 = $9;
      $5_1 = $4_1 - 32 | 0;
      $6_1 = $5_1 & 31;
      if (($5_1 & 63) >>> 0 >= 32) {
       $2_1 = $9 << $6_1;
       $6_1 = 0;
      } else {
       $2_1 = (1 << $6_1) - 1 & $8 >>> 32 - $6_1 | $2_1 << $6_1;
       $6_1 = $8 << $6_1;
      }
      $9 = $2_1;
      $8 = $6_1;
      $6_1 = HEAP32[$12 + 20 >> 2];
      $5_1 = HEAP32[$12 + 16 >> 2];
      $2_1 = 96 - $4_1 | 0;
      $4_1 = $2_1 & 31;
      if (($2_1 & 63) >>> 0 >= 32) {
       $2_1 = 0;
       $4_1 = $6_1 >>> $4_1 | 0;
      } else {
       $2_1 = $6_1 >>> $4_1 | 0;
       $4_1 = ((1 << $4_1) - 1 & $6_1) << 32 - $4_1 | $5_1 >>> $4_1;
      }
      $4_1 = $8 | $4_1;
      $2_1 = $2_1 | $9;
     } else {
      $6_1 = 32 - $4_1 | 0;
      $4_1 = $2_1;
      $5_1 = $9;
      $9 = $6_1 & 31;
      if (($6_1 & 63) >>> 0 >= 32) {
       $2_1 = 0;
       $4_1 = $4_1 >>> $9 | 0;
      } else {
       $2_1 = $4_1 >>> $9 | 0;
       $4_1 = ((1 << $9) - 1 & $4_1) << 32 - $9 | $5_1 >>> $9;
      }
     }
     __wasm_i64_mul($4_1, $2_1, $7, $14);
     $7 = i64toi32_i32$HIGH_BITS;
     $4_1 = $7 + $13 | 0;
     $2_1 = $15;
     $7 = $4_1 >>> 0 < $7 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $2_1 = $7 << 2 | $4_1 >>> 30;
     global$12 = $1_1 * (+($4_1 << 2 >>> 0) + +($2_1 | 0) * 4294967296.0);
     $2_1 = ($7 >>> 30) + ($2_1 >>> 31) | 0;
     $2_1 = $11 ? 0 - $2_1 | 0 : $2_1;
    }
    $1_1 = global$12;
    if ($2_1 & 1) {
     $10 = $1_1;
     $3 = $1_1 * $1_1;
     $1_1 = $3 * $1_1;
     $0_1 = Math_fround($10 + $1_1 * ($3 * .008333329385889463 + -.16666666641626524) + $1_1 * ($3 * $3) * ($3 * 2.718311493989822e-06 + -1.9839334836096632e-04));
    } else {
     $1_1 = $1_1 * $1_1;
     $3 = $1_1 * $1_1;
     $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $3 * .04166662332373906 + $3 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
    }
    return $2_1 + 1 & 2 ? Math_fround(-$0_1) : $0_1;
   }
   return Math_fround($1_1 * -.499999997251031 + 1.0 + $3 * .04166662332373906 + $3 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
  }
  return Math_fround($3 + $10 * ($1_1 * .008333329385889463 + -.16666666641626524) + $10 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04));
 }
 
 function $2($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = Math_fround($2_1);
  if (($0_1 | 0) < 0 | (global$0 | 0) <= ($0_1 | 0) | ($1_1 | 0) < 0 | (global$1 | 0) <= ($1_1 | 0)) {
   return 0
  }
  return Math_fround(HEAPF32[(Math_imul(global$0, $1_1) + $0_1 << 2) + 16842752 >> 2] * Math_fround($2_1 + Math_fround(-.20999999344348907))) < Math_fround(1.0) | 0;
 }
 
 function $4() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7 = 0, $8 = 0, $9 = 0, $10 = Math_fround(0), $11 = Math_fround(0), $12 = 0, $13 = 0;
  $1_1 = ~~Math_fround(global$4 + Math_fround(Math_fround(global$6 * global$2) / Math_fround(82.0)));
  $2_1 = ($1_1 | 0) >= 0 ? $1_1 : 0;
  while (1) {
   if ((global$1 | 0) > ($2_1 | 0)) {
    $10 = Math_fround(Math_fround(Math_fround($2_1 | 0) - global$4) / Math_fround(global$6 * global$2));
    $4_1 = Math_fround(Math_fround(1.0) / $10);
    $3 = Math_fround($4_1 / global$2);
    $11 = Math_fround($3 * global$8);
    $5_1 = Math_fround(Math_fround(global$5 + Math_fround($4_1 * global$9)) - Math_fround(global$3 * $11));
    $3 = Math_fround($3 * global$9);
    $6_1 = Math_fround(Math_fround(global$7 - Math_fround($4_1 * global$8)) - Math_fround(global$3 * $3));
    $7 = ~~Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround($4_1 + Math_fround(-7.0)) * Math_fround(2.0999999046325684)), Math_fround(222.0))), Math_fround(0.0))) >>> 0;
    $8 = Math_imul(global$0, $2_1) << 2;
    $9 = 0;
    while (1) {
     if ((global$0 | 0) > ($9 | 0)) {
      $1_1 = HEAP32[((~~Math_fround(Math_fround($5_1 * Math_fround(64.0)) + Math_fround(2048.0)) & 4095) + ((~~Math_fround(Math_fround($6_1 * Math_fround(64.0)) + Math_fround(2048.0)) & 4095) << 12) << 2) + 33619968 >> 2];
      if ($7) {
       $0_1 = 256 - $7 | 0;
       $1_1 = Math_imul($0_1, $1_1 & 65280) + Math_imul($7, 57344) >>> 8 & 65280 | (Math_imul($0_1, $1_1 & 16711935) + Math_imul($7, 15597741) >>> 8 & 16711935 | -16777216);
      }
      $13 = $8 + 65536 | 0;
      $12 = ~~Math_fround(Math_fround($6_1 - global$11) * Math_fround(64.0));
      $0_1 = ~~Math_fround(Math_fround($5_1 - global$10) * Math_fround(64.0));
      if ($12 >>> 0 < 1280 & $0_1 >>> 0 < 1280) {
       $0_1 = ($0_1 + 115408896 | 0) + Math_imul($12, 1280) | 0;
       $0_1 = HEAPU8[$0_1 + 1280 | 0] + (HEAPU8[$0_1 - 1280 | 0] + (HEAPU8[$0_1 + 1 | 0] + (HEAPU8[$0_1 | 0] + HEAPU8[$0_1 - 1 | 0] | 0) | 0) | 0) | 0;
       if ($0_1) {
        $1_1 = Math_imul(1024 - $0_1 | 0, $1_1 & 255) >>> 10 & 255 | -16777216 | Math_imul(1024 - (($0_1 << 2 >>> 0) / 5 | 0) | 0, $1_1 >>> 8 & 255) >>> 10 << 8 | Math_imul(1024 - (($0_1 >>> 0) / 3 | 0) | 0, $1_1 >>> 16 & 255) >>> 10 << 16
       }
      }
      HEAP32[$13 >> 2] = $1_1;
      HEAPF32[$8 + 16842752 >> 2] = $10;
      $9 = $9 + 1 | 0;
      $5_1 = Math_fround($5_1 + $11);
      $6_1 = Math_fround($6_1 + $3);
      $8 = $8 + 4 | 0;
      continue;
     }
     break;
    };
    $2_1 = $2_1 + 1 | 0;
    continue;
   }
   break;
  };
 }
 
 function $5($0_1, $1_1, $2_1, $3, $4_1, $5_1, $6_1, $7, $8) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = Math_fround($2_1);
  $3 = Math_fround($3);
  $4_1 = Math_fround($4_1);
  $5_1 = Math_fround($5_1);
  $6_1 = Math_fround($6_1);
  $7 = Math_fround($7);
  $8 = $8 | 0;
  var $9 = Math_fround(0), $10 = 0, $11 = 0, $12 = Math_fround(0), $13 = Math_fround(0), $14 = 0, $15 = Math_fround(0), $16 = Math_fround(0), $17 = Math_fround(0), $18 = Math_fround(0), $19 = Math_fround(0), $20 = 0, $21 = 0, $22 = Math_fround(0), $23 = Math_fround(0), $24 = 0, $25 = Math_fround(0), $26 = Math_fround(0), $27 = 0, $28 = 0, $29 = 0, $30 = Math_fround(0), $31 = Math_fround(0), $32 = Math_fround(0), $33 = Math_fround(0), $34 = Math_fround(0), $35 = Math_fround(0), $36 = Math_fround(0), $37 = Math_fround(0), $38 = Math_fround(0), $39 = Math_fround(0), $40 = Math_fround(0), $41 = 0, $42 = 0, $43 = Math_fround(0), $44 = Math_fround(0), $45 = Math_fround(0), $46 = 0, $47 = Math_fround(0), $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0), $51 = Math_fround(0), $52 = Math_fround(0), $53 = Math_fround(0), $54 = Math_fround(0), $55 = Math_fround(0), $56 = Math_fround(0), $57 = 0, $58 = 0;
  $37 = $1($5_1);
  $38 = $0($5_1);
  $39 = $1($6_1);
  $40 = $0($6_1);
  $21 = ($0_1 << 5) + 100728832 | 0;
  while (1) {
   if (($1_1 | 0) > ($41 | 0)) {
    $18 = Math_fround(0.0);
    $0_1 = 0;
    while (1) {
     if (($0_1 | 0) < 3) {
      block1 : {
       $10 = Math_imul($0_1, 10) + $21 | 0;
       $6_1 = Math_fround(Math_fround(HEAP16[$10 >> 1]) * Math_fround(.00390625));
       $9 = Math_fround(Math_fround(HEAP16[$10 + 2 >> 1]) * Math_fround(.00390625));
       $15 = Math_fround(Math_fround(Math_fround($6_1 * $39) - Math_fround($9 * $40)) * $7);
       $13 = Math_fround(Math_fround(HEAP16[$10 + 4 >> 1]) * Math_fround(.00390625));
       $5_1 = Math_fround(Math_fround($2_1 + Math_fround($37 * $15)) - Math_fround(Math_fround($38 * $13) * $7));
       $9 = Math_fround($3 + Math_fround(Math_fround(Math_fround($9 * $39) + Math_fround($6_1 * $40)) * $7));
       $6_1 = Math_fround(Math_fround($4_1 + Math_fround($38 * $15)) + Math_fround(Math_fround($37 * $13) * $7));
       block : {
        if ($8) {
         $5_1 = Math_fround(Math_fround(Math_fround($5_1 + Math_fround($9 * Math_fround(.7799999713897705))) - global$10) * Math_fround(64.0));
         $6_1 = Math_fround(Math_fround(Math_fround($6_1 + Math_fround($9 * Math_fround(.41999998688697815))) - global$11) * Math_fround(64.0));
         if ($0_1) {
          if (($0_1 | 0) == 1) {
           $22 = $5_1;
           $16 = $6_1;
          } else {
           $25 = $5_1;
           $19 = $6_1;
          }
         } else {
          $17 = $5_1;
          $12 = $6_1;
         }
         break block;
        }
        $13 = Math_fround($5_1 - global$5);
        $6_1 = Math_fround($6_1 - global$7);
        $15 = Math_fround(Math_fround($13 * global$9) - Math_fround($6_1 * global$8));
        if ($15 < Math_fround(.3100000023841858)) {
         $18 = Math_fround(-1.0e3);
         break block1;
        }
        $5_1 = Math_fround(Math_fround(1.0) / $15);
        $23 = Math_fround(global$2 * $5_1);
        $6_1 = Math_fround(global$3 + Math_fround($23 * Math_fround(Math_fround($13 * global$8) + Math_fround($6_1 * global$9))));
        $9 = Math_fround(global$4 - Math_fround($23 * Math_fround($9 - global$6)));
        $18 = Math_fround($18 + $15);
        if ($0_1) {
         if (($0_1 | 0) == 1) {
          $22 = $6_1;
          $16 = $9;
          $47 = $5_1;
         } else {
          $25 = $6_1;
          $19 = $9;
          $48 = $5_1;
         }
        } else {
         $17 = $6_1;
         $12 = $9;
         $30 = $5_1;
        }
       }
       $0_1 = $0_1 + 1 | 0;
       continue;
      }
     }
     break;
    };
    block2 : {
     if ($8) {
      $0_1 = ~~Math_fround(Math_min(Math_fround(Math_min($16, $19)), $12));
      $0_1 = ($0_1 | 0) >= 0 ? $0_1 : 0;
      $6_1 = Math_fround($22 - $17);
      $9 = Math_fround($19 - $12);
      $18 = Math_fround($16 - $12);
      $15 = Math_fround($25 - $17);
      $5_1 = Math_fround(Math_fround($6_1 * $9) - Math_fround($18 * $15));
      if (Math_fround(Math_abs($5_1)) < Math_fround(.009999999776482582)) {
       break block2
      }
      $10 = ~~Math_fround(Math_min(Math_fround(Math_min($22, $25)), $17));
      $11 = ($10 | 0) >= 0 ? $10 : 0;
      $10 = ~~Math_fround(Math_max(Math_fround(Math_max($22, $25)), $17));
      $24 = ($10 | 0) > 1279 ? 1279 : $10;
      $10 = ~~Math_fround(Math_max(Math_fround(Math_max($16, $19)), $12));
      $14 = ($10 | 0) > 1279 ? 1279 : $10;
      while (1) {
       if (($0_1 | 0) <= ($14 | 0)) {
        $10 = $11;
        while (1) {
         if (($10 | 0) <= ($24 | 0)) {
          $13 = Math_fround(Math_fround($0_1 | 0) - $12);
          $23 = Math_fround(Math_fround($10 | 0) - $17);
          $26 = Math_fround(Math_fround(Math_fround($6_1 * $13) - Math_fround($18 * $23)) / $5_1);
          $13 = Math_fround(Math_fround(Math_fround($9 * $23) - Math_fround($15 * $13)) / $5_1);
          if ($26 >= Math_fround(0.0) & $13 >= Math_fround(0.0) & Math_fround($13 + $26) <= Math_fround(1.0)) {
           HEAP8[($10 + 115408896 | 0) + Math_imul($0_1, 1280) | 0] = $8
          }
          $10 = $10 + 1 | 0;
          continue;
         }
         break;
        };
        $0_1 = $0_1 + 1 | 0;
        continue;
       }
       break;
      };
      break block2;
     }
     if ($18 <= Math_fround(0.0)) {
      break block2
     }
     $0_1 = HEAPU16[$21 + 6 >> 1] | HEAPU8[$21 + 8 | 0] << 16;
     $14 = HEAPU16[$21 + 16 >> 1] | HEAPU8[$21 + 18 | 0] << 16;
     $20 = HEAPU16[$21 + 26 >> 1] | HEAPU8[$21 + 28 | 0] << 16;
     $27 = ~~Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround($18 * Math_fround(.3330000042915344)) + Math_fround(-7.0)) * Math_fround(2.0999999046325684)), Math_fround(222.0))), Math_fround(0.0))) >>> 0;
     $13 = Math_fround($16 - $12);
     $23 = Math_fround($25 - $17);
     $26 = Math_fround($22 - $17);
     $31 = Math_fround($19 - $12);
     $5_1 = Math_fround(Math_fround($13 * $23) - Math_fround($26 * $31));
     __inlined_func$3 : {
      if (Math_fround(Math_abs($5_1)) < Math_fround(.14000000059604645)) {
       break __inlined_func$3
      }
      $10 = ~~Math_fround(Math_ceil(Math_fround(Math_min(Math_fround(Math_min($22, $25)), $17))));
      $10 = ($10 | 0) >= 0 ? $10 : 0;
      $11 = global$0 - 1 | 0;
      $24 = ~~Math_fround(Math_max(Math_fround(Math_max($22, $25)), $17));
      $24 = ($11 | 0) < ($24 | 0) ? $11 : $24;
      if (($10 | 0) > ($24 | 0)) {
       break __inlined_func$3
      }
      $11 = global$1 - 1 | 0;
      $28 = ~~Math_fround(Math_max(Math_fround(Math_max($16, $19)), $12));
      $42 = ($11 | 0) < ($28 | 0) ? $11 : $28;
      $11 = ~~Math_fround(Math_ceil(Math_fround(Math_min(Math_fround(Math_min($16, $19)), $12))));
      $11 = ($11 | 0) >= 0 ? $11 : 0;
      if (($42 | 0) < ($11 | 0)) {
       break __inlined_func$3
      }
      $32 = Math_fround(($0_1 & 255) >>> 0);
      $49 = Math_fround(Math_fround(($14 & 255) >>> 0) - $32);
      $33 = Math_fround(($0_1 >>> 8 & 255) >>> 0);
      $50 = Math_fround(Math_fround(($14 >>> 8 & 255) >>> 0) - $33);
      $34 = Math_fround($0_1 >>> 16 >>> 0);
      $51 = Math_fround(Math_fround($14 >>> 16 >>> 0) - $34);
      $35 = Math_fround(Math_fround(-$31) / $5_1);
      $6_1 = Math_fround(Math_fround($10 | 0) - $17);
      $43 = Math_fround($23 / $5_1);
      $9 = Math_fround(Math_fround($11 | 0) - $12);
      $18 = Math_fround(Math_fround($35 * $6_1) + Math_fround($43 * $9));
      $36 = Math_fround($13 / $5_1);
      $44 = Math_fround(Math_fround(-$26) / $5_1);
      $15 = Math_fround(Math_fround($36 * $6_1) + Math_fround($44 * $9));
      $28 = ($0_1 | 0) == ($14 | 0);
      if ($28) {
       $28 = ($14 | 0) == ($20 | 0)
      }
      $52 = Math_fround(Math_fround(($20 & 255) >>> 0) - $32);
      $53 = Math_fround(Math_fround(($20 >>> 8 & 255) >>> 0) - $33);
      $54 = Math_fround(Math_fround($20 >>> 16 >>> 0) - $34);
      $55 = Math_fround($47 - $30);
      $56 = Math_fround($48 - $30);
      $14 = 256 - $27 | 0;
      $57 = Math_imul($14, $0_1 & 65280) + Math_imul($27, 57344) >>> 8 & 65280 | (Math_imul($14, $0_1 & 16711935) + Math_imul($27, 15597741) >>> 8 & 16711935 | -16777216);
      while (1) {
       if (($11 | 0) <= ($42 | 0)) {
        $14 = $24;
        $0_1 = $10;
        if (($14 - $0_1 | 0) > 14) {
         $5_1 = Math_fround(global$0 | 0);
         $6_1 = Math_fround(-1.0);
         $9 = Math_fround($11 | 0);
         if ($12 != $16 & Math_fround(Math_fround($12 - $9) * Math_fround($16 - $9)) <= Math_fround(0.0)) {
          $6_1 = Math_fround($17 + Math_fround(Math_fround(Math_fround($9 - $12) * $26) / $13));
          $5_1 = $6_1;
         }
         if ($12 != $19 & Math_fround(Math_fround($12 - $9) * Math_fround($19 - $9)) <= Math_fround(0.0)) {
          $45 = Math_fround($17 + Math_fround(Math_fround(Math_fround($9 - $12) * $23) / $31));
          $5_1 = Math_fround(Math_min($45, $5_1));
          $6_1 = Math_fround(Math_max($6_1, $45));
         }
         if ($16 != $19 & Math_fround(Math_fround($16 - $9) * Math_fround($19 - $9)) <= Math_fround(0.0)) {
          $9 = Math_fround($22 + Math_fround(Math_fround(Math_fround($9 - $16) * Math_fround($25 - $22)) / Math_fround($19 - $16)));
          $5_1 = Math_fround(Math_min($9, $5_1));
          $6_1 = Math_fround(Math_max($6_1, $9));
         }
         $0_1 = ~~$6_1 + 1 | 0;
         $14 = ($0_1 | 0) > ($24 | 0) ? $24 : $0_1;
         $0_1 = ~~$5_1 - 1 | 0;
         $0_1 = ($0_1 | 0) < ($10 | 0) ? $10 : $0_1;
        }
        $5_1 = Math_fround($0_1 - $10 | 0);
        $6_1 = Math_fround($18 + Math_fround($5_1 * $35));
        $5_1 = Math_fround($15 + Math_fround($5_1 * $36));
        $20 = Math_imul(global$0, $11) + $0_1 << 2;
        while (1) {
         if (($0_1 | 0) <= ($14 | 0)) {
          block5 : {
           if ($5_1 < Math_fround(-7.999999797903001e-05) | $6_1 < Math_fround(-7.999999797903001e-05) | Math_fround($6_1 + $5_1) > Math_fround(1.0000799894332886)) {
            break block5
           }
           $9 = Math_fround(Math_fround($30 + Math_fround($6_1 * $55)) + Math_fround($5_1 * $56));
           if ($9 <= HEAPF32[$20 + 16842752 >> 2]) {
            break block5
           }
           $58 = $20 + 65536 | 0;
           if ($28) {
            $29 = $57
           } else {
            $29 = 256 - $27 | 0;
            $46 = ~~Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($32 + Math_fround($49 * $6_1)) + Math_fround($52 * $5_1)), Math_fround(0.0))), Math_fround(255.0))) >>> 0 | ~~Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($33 + Math_fround($50 * $6_1)) + Math_fround($53 * $5_1)), Math_fround(0.0))), Math_fround(255.0))) >>> 0 << 8 | ~~Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($34 + Math_fround($51 * $6_1)) + Math_fround($54 * $5_1)), Math_fround(0.0))), Math_fround(255.0))) >>> 0 << 16;
            $29 = Math_imul($29, $46 & 65280) + Math_imul($27, 57344) >>> 8 & 65280 | (Math_imul($46 & 16711935, $29) + Math_imul($27, 15597741) >>> 8 & 16711935 | -16777216);
           }
           HEAP32[$58 >> 2] = $29;
           HEAPF32[$20 + 16842752 >> 2] = $9;
          }
          $0_1 = $0_1 + 1 | 0;
          $6_1 = Math_fround($6_1 + $35);
          $5_1 = Math_fround($5_1 + $36);
          $20 = $20 + 4 | 0;
          continue;
         }
         break;
        };
        $11 = $11 + 1 | 0;
        $18 = Math_fround($18 + $43);
        $15 = Math_fround($15 + $44);
        continue;
       }
       break;
      };
     }
    }
    $41 = $41 + 1 | 0;
    $21 = $21 + 32 | 0;
    continue;
   }
   break;
  };
 }
 
 function $6($0_1, $1_1, $2_1, $3, $4_1, $5_1, $6_1, $7, $8, $9) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = Math_fround($2_1);
  $3 = Math_fround($3);
  $4_1 = Math_fround($4_1);
  $5_1 = Math_fround($5_1);
  $6_1 = Math_fround($6_1);
  $7 = Math_fround($7);
  $8 = Math_fround($8);
  $9 = Math_fround($9);
  global$0 = $0_1;
  global$1 = $1_1;
  global$2 = $6_1;
  global$3 = Math_fround(Math_fround($0_1 | 0) * Math_fround(.5));
  global$4 = $7;
  global$5 = $2_1;
  global$6 = $3;
  global$7 = $4_1;
  global$8 = $1($5_1);
  global$9 = $0($5_1);
  $0_1 = Math_imul($0_1, $1_1) << 2;
  wasm2js_memory_fill(16842752, 0, $0_1);
  wasm2js_memory_fill(65536, 0, $0_1);
  global$10 = Math_fround($8 + Math_fround(-9.0));
  global$11 = Math_fround($9 + Math_fround(-9.0));
  wasm2js_memory_fill(115408896, 0, 1638400);
 }
 
 function __wasm_i64_mul($0_1, $1_1, $2_1, $3) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8 = 0, $9 = 0;
  $4_1 = $2_1 >>> 16 | 0;
  $5_1 = $0_1 >>> 16 | 0;
  $9 = Math_imul($4_1, $5_1);
  $6_1 = $2_1 & 65535;
  $7 = $0_1 & 65535;
  $8 = Math_imul($6_1, $7);
  $5_1 = ($8 >>> 16 | 0) + Math_imul($5_1, $6_1) | 0;
  $4_1 = ($5_1 & 65535) + Math_imul($4_1, $7) | 0;
  i64toi32_i32$HIGH_BITS = (Math_imul($1_1, $2_1) + $9 | 0) + Math_imul($0_1, $3) + ($5_1 >>> 16) + ($4_1 >>> 16) | 0;
  return $8 & 65535 | $4_1 << 16;
 }
 
 function __wasm_nearest_f64($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0;
  $1_1 = Math_floor($0_1);
  $2_1 = $0_1 - $1_1;
  if (!($2_1 < .5)) {
   $0_1 = Math_ceil($0_1);
   if ($2_1 > .5) {
    return $0_1
   }
   $2_1 = $0_1;
   $0_1 = $1_1 * .5;
   $1_1 = $0_1 - Math_floor($0_1) == 0.0 ? $1_1 : $2_1;
  }
  return $1_1;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 return {
  "begin": $6, 
  "field": $4, 
  "visible": $2, 
  "draw": $5, 
  "memory": Object.create(Object.prototype, {
   "grow": {
    
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  })
 };
}

var retasmFunc = asmFunc({
});
export var begin = retasmFunc.begin;
export var field = retasmFunc.field;
export var visible = retasmFunc.visible;
export var draw = retasmFunc.draw;
export var memory = retasmFunc.memory;
