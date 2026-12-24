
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
 var buffer = new ArrayBuffer(67108864);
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
 var global$10 = 0.0;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3_1 = 0.0, $4 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8 = 0, $9 = 0, $10 = 0.0, $11 = 0, $12 = 0, $13 = 0, $14 = 0, $15 = 0;
  $2_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  $11 = $2_1 >>> 31 | 0;
  block : {
   $7_1 = $2_1 & 2147483647;
   if ($7_1 >>> 0 <= 1061752794) {
    if ($7_1 >>> 0 < 964689920) {
     return $0_1
    }
    $1_1 = +$0_1;
    $3_1 = $1_1 * $1_1;
    $10 = $3_1 * $1_1;
    break block;
   }
   if ($7_1 >>> 0 <= 1081824209) {
    if ($7_1 >>> 0 <= 1075235811) {
     if ($11) {
      $1_1 = +$0_1 + 1.5707963267948966;
      $1_1 = $1_1 * $1_1;
      $3_1 = $1_1 * $1_1;
      $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $3_1 * .04166662332373906 + $3_1 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
     } else {
      $1_1 = +$0_1 + -1.5707963267948966;
      $1_1 = $1_1 * $1_1;
      $3_1 = $1_1 * $1_1;
      $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $3_1 * .04166662332373906 + $3_1 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
     }
     return $0_1;
    }
    $1_1 = +$0_1;
    $1_1 = -($11 ? $1_1 + 3.141592653589793 : $1_1 + -3.141592653589793);
    $3_1 = $1_1 * $1_1;
    $10 = $3_1 * $1_1;
    break block;
   }
   if ($7_1 >>> 0 <= 1088565717) {
    if ($7_1 >>> 0 <= 1085271519) {
     if ($11) {
      $1_1 = +$0_1 + 4.71238898038469;
      $1_1 = $1_1 * $1_1;
      $3_1 = $1_1 * $1_1;
      $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $3_1 * .04166662332373906 + $3_1 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
     } else {
      $1_1 = +$0_1 + -4.71238898038469;
      $1_1 = $1_1 * $1_1;
      $3_1 = $1_1 * $1_1;
      $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $3_1 * .04166662332373906 + $3_1 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
     }
     return $0_1;
    }
    $1_1 = +$0_1;
    $1_1 = $11 ? $1_1 + 6.283185307179586 : $1_1 + -6.283185307179586;
    $3_1 = $1_1 * $1_1;
    $10 = $3_1 * $1_1;
    break block;
   }
   if ($7_1 >>> 0 >= 2139095040) {
    return Math_fround($0_1 - $0_1)
   }
   block1 : {
    if ($7_1 >>> 0 < 1305022427) {
     $3_1 = +$0_1;
     $1_1 = __wasm_nearest_f64($3_1 * .6366197723675814);
     global$10 = $3_1 - $1_1 * 1.5707963109016418 - $1_1 * 1.5893254773528196e-08;
     $2_1 = ~~$1_1;
     break block1;
    }
    $2_1 = ($7_1 >>> 23 | 0) - 152 | 0;
    $4 = $2_1 & 63;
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
    $7_1 = $7_1 & 8388607 | 8388608;
    $14 = 0;
    $13 = HEAP32[$12 + 4 >> 2];
    $8 = HEAP32[$12 >> 2];
    $5_1 = $4 & 31;
    if (($4 & 63) >>> 0 >= 32) {
     $6_1 = $8 << $5_1;
     $5_1 = 0;
    } else {
     $6_1 = (1 << $5_1) - 1 & $8 >>> 32 - $5_1 | $13 << $5_1;
     $5_1 = $8 << $5_1;
    }
    $15 = $5_1;
    $13 = $9;
    $8 = 64 - $4 | 0;
    $5_1 = $8 & 31;
    if (($8 & 63) >>> 0 >= 32) {
     $8 = 0;
     $5_1 = $2_1 >>> $5_1 | 0;
    } else {
     $8 = $2_1 >>> $5_1 | 0;
     $5_1 = ((1 << $5_1) - 1 & $2_1) << 32 - $5_1 | $13 >>> $5_1;
    }
    $13 = __wasm_i64_mul($7_1, $14, $15 | $5_1, $6_1 | $8);
    $15 = i64toi32_i32$HIGH_BITS;
    if ($4 >>> 0 > 32) {
     $8 = $9;
     $5_1 = $4 - 32 | 0;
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
     $2_1 = 96 - $4 | 0;
     $4 = $2_1 & 31;
     if (($2_1 & 63) >>> 0 >= 32) {
      $2_1 = 0;
      $4 = $6_1 >>> $4 | 0;
     } else {
      $2_1 = $6_1 >>> $4 | 0;
      $4 = ((1 << $4) - 1 & $6_1) << 32 - $4 | $5_1 >>> $4;
     }
     $4 = $8 | $4;
     $2_1 = $2_1 | $9;
    } else {
     $6_1 = 32 - $4 | 0;
     $4 = $2_1;
     $5_1 = $9;
     $9 = $6_1 & 31;
     if (($6_1 & 63) >>> 0 >= 32) {
      $2_1 = 0;
      $4 = $4 >>> $9 | 0;
     } else {
      $2_1 = $4 >>> $9 | 0;
      $4 = ((1 << $9) - 1 & $4) << 32 - $9 | $5_1 >>> $9;
     }
    }
    __wasm_i64_mul($4, $2_1, $7_1, $14);
    $7_1 = i64toi32_i32$HIGH_BITS;
    $4 = $7_1 + $13 | 0;
    $2_1 = $15;
    $7_1 = $4 >>> 0 < $7_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
    $2_1 = $7_1 << 2 | $4 >>> 30;
    global$10 = $1_1 * (+($4 << 2 >>> 0) + +($2_1 | 0) * 4294967296.0);
    $2_1 = ($7_1 >>> 30) + ($2_1 >>> 31) | 0;
    $2_1 = $11 ? 0 - $2_1 | 0 : $2_1;
   }
   $1_1 = global$10;
   if ($2_1 & 1) {
    $1_1 = $1_1 * $1_1;
    $3_1 = $1_1 * $1_1;
    $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $3_1 * .04166662332373906 + $3_1 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
   } else {
    $10 = $1_1;
    $3_1 = $1_1 * $1_1;
    $1_1 = $3_1 * $1_1;
    $0_1 = Math_fround($10 + $1_1 * ($3_1 * .008333329385889463 + -.16666666641626524) + $1_1 * ($3_1 * $3_1) * ($3_1 * 2.718311493989822e-06 + -1.9839334836096632e-04));
   }
   return $2_1 & 2 ? Math_fround(-$0_1) : $0_1;
  }
  return Math_fround($1_1 + $10 * ($3_1 * .008333329385889463 + -.16666666641626524) + $10 * ($3_1 * $3_1) * ($3_1 * 2.718311493989822e-06 + -1.9839334836096632e-04));
 }
 
 function $1($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3_1 = 0.0, $4 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8 = 0, $9 = 0, $10 = 0.0, $11 = 0, $12 = 0, $13 = 0, $14 = 0, $15 = 0;
  $2_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  $11 = $2_1 >>> 31 | 0;
  folding_inner0 : {
   block : {
    $7_1 = $2_1 & 2147483647;
    if ($7_1 >>> 0 <= 1061752794) {
     if ($7_1 >>> 0 < 964689920) {
      return Math_fround(1.0)
     }
     $1_1 = +$0_1;
     $1_1 = $1_1 * $1_1;
     $3_1 = $1_1 * $1_1;
     break block;
    }
    if ($7_1 >>> 0 <= 1081824209) {
     if ($7_1 >>> 0 > 1075235811) {
      $1_1 = +$0_1;
      $1_1 = $11 ? $1_1 + 3.141592653589793 : $1_1 + -3.141592653589793;
      $1_1 = $1_1 * $1_1;
      $3_1 = $1_1 * $1_1;
      return Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $3_1 * .04166662332373906 + $3_1 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
     } else {
      if ($11) {
       $3_1 = +$0_1 + 1.5707963267948966;
       $1_1 = $3_1 * $3_1;
       $10 = $1_1 * $3_1;
      } else {
       $3_1 = 1.5707963267948966 - +$0_1;
       $1_1 = $3_1 * $3_1;
       $10 = $1_1 * $3_1;
      }
      break folding_inner0;
     }
    }
    if ($7_1 >>> 0 <= 1088565717) {
     if ($7_1 >>> 0 > 1085271519) {
      $1_1 = +$0_1;
      $1_1 = $11 ? $1_1 + 6.283185307179586 : $1_1 + -6.283185307179586;
      $1_1 = $1_1 * $1_1;
      $3_1 = $1_1 * $1_1;
      break block;
     } else {
      if ($11) {
       $3_1 = +Math_fround(-$0_1) + -4.71238898038469;
       $1_1 = $3_1 * $3_1;
       $10 = $1_1 * $3_1;
      } else {
       $3_1 = +$0_1 + -4.71238898038469;
       $1_1 = $3_1 * $3_1;
       $10 = $1_1 * $3_1;
      }
      break folding_inner0;
     }
    }
    if ($7_1 >>> 0 >= 2139095040) {
     return Math_fround($0_1 - $0_1)
    }
    block1 : {
     if ($7_1 >>> 0 < 1305022427) {
      $3_1 = +$0_1;
      $1_1 = __wasm_nearest_f64($3_1 * .6366197723675814);
      global$10 = $3_1 - $1_1 * 1.5707963109016418 - $1_1 * 1.5893254773528196e-08;
      $2_1 = ~~$1_1;
      break block1;
     }
     $2_1 = ($7_1 >>> 23 | 0) - 152 | 0;
     $4 = $2_1 & 63;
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
     $7_1 = $7_1 & 8388607 | 8388608;
     $14 = 0;
     $13 = HEAP32[$12 + 4 >> 2];
     $8 = HEAP32[$12 >> 2];
     $5_1 = $4 & 31;
     if (($4 & 63) >>> 0 >= 32) {
      $6_1 = $8 << $5_1;
      $5_1 = 0;
     } else {
      $6_1 = (1 << $5_1) - 1 & $8 >>> 32 - $5_1 | $13 << $5_1;
      $5_1 = $8 << $5_1;
     }
     $15 = $5_1;
     $13 = $9;
     $8 = 64 - $4 | 0;
     $5_1 = $8 & 31;
     if (($8 & 63) >>> 0 >= 32) {
      $8 = 0;
      $5_1 = $2_1 >>> $5_1 | 0;
     } else {
      $8 = $2_1 >>> $5_1 | 0;
      $5_1 = ((1 << $5_1) - 1 & $2_1) << 32 - $5_1 | $13 >>> $5_1;
     }
     $13 = __wasm_i64_mul($7_1, $14, $15 | $5_1, $6_1 | $8);
     $15 = i64toi32_i32$HIGH_BITS;
     if ($4 >>> 0 > 32) {
      $8 = $9;
      $5_1 = $4 - 32 | 0;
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
      $2_1 = 96 - $4 | 0;
      $4 = $2_1 & 31;
      if (($2_1 & 63) >>> 0 >= 32) {
       $2_1 = 0;
       $4 = $6_1 >>> $4 | 0;
      } else {
       $2_1 = $6_1 >>> $4 | 0;
       $4 = ((1 << $4) - 1 & $6_1) << 32 - $4 | $5_1 >>> $4;
      }
      $4 = $8 | $4;
      $2_1 = $2_1 | $9;
     } else {
      $6_1 = 32 - $4 | 0;
      $4 = $2_1;
      $5_1 = $9;
      $9 = $6_1 & 31;
      if (($6_1 & 63) >>> 0 >= 32) {
       $2_1 = 0;
       $4 = $4 >>> $9 | 0;
      } else {
       $2_1 = $4 >>> $9 | 0;
       $4 = ((1 << $9) - 1 & $4) << 32 - $9 | $5_1 >>> $9;
      }
     }
     __wasm_i64_mul($4, $2_1, $7_1, $14);
     $7_1 = i64toi32_i32$HIGH_BITS;
     $4 = $7_1 + $13 | 0;
     $2_1 = $15;
     $7_1 = $4 >>> 0 < $7_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
     $2_1 = $7_1 << 2 | $4 >>> 30;
     global$10 = $1_1 * (+($4 << 2 >>> 0) + +($2_1 | 0) * 4294967296.0);
     $2_1 = ($7_1 >>> 30) + ($2_1 >>> 31) | 0;
     $2_1 = $11 ? 0 - $2_1 | 0 : $2_1;
    }
    $1_1 = global$10;
    if ($2_1 & 1) {
     $10 = $1_1;
     $3_1 = $1_1 * $1_1;
     $1_1 = $3_1 * $1_1;
     $0_1 = Math_fround($10 + $1_1 * ($3_1 * .008333329385889463 + -.16666666641626524) + $1_1 * ($3_1 * $3_1) * ($3_1 * 2.718311493989822e-06 + -1.9839334836096632e-04));
    } else {
     $1_1 = $1_1 * $1_1;
     $3_1 = $1_1 * $1_1;
     $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $3_1 * .04166662332373906 + $3_1 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
    }
    return $2_1 + 1 & 2 ? Math_fround(-$0_1) : $0_1;
   }
   return Math_fround($1_1 * -.499999997251031 + 1.0 + $3_1 * .04166662332373906 + $3_1 * $1_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
  }
  return Math_fround($3_1 + $10 * ($1_1 * .008333329385889463 + -.16666666641626524) + $10 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04));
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
 
 function $3($0_1, $1_1, $2_1, $3_1, $4, $5_1, $6_1, $7_1, $8, $9, $10, $11) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  $4 = Math_fround($4);
  $5_1 = Math_fround($5_1);
  $6_1 = Math_fround($6_1);
  $7_1 = Math_fround($7_1);
  $8 = Math_fround($8);
  $9 = Math_fround($9);
  $10 = Math_fround($10);
  $11 = Math_fround($11);
  var $12 = 0, $13 = 0, $14 = Math_fround(0), $15 = 0, $16 = Math_fround(0), $17 = 0, $18 = 0, $19 = Math_fround(0), $20 = Math_fround(0), $21 = 0, $22 = Math_fround(0), $23 = Math_fround(0), $24 = 0;
  global$0 = $0_1;
  global$1 = $1_1;
  global$2 = $6_1;
  global$3 = Math_fround(Math_fround($0_1 | 0) * Math_fround(.5));
  global$4 = $7_1;
  global$5 = $2_1;
  global$6 = $3_1;
  global$7 = $4;
  global$8 = $1($5_1);
  global$9 = $0($5_1);
  $12 = Math_imul($0_1, $1_1) << 2;
  wasm2js_memory_fill(16842752, 0, $12);
  wasm2js_memory_fill(65536, 0, $12);
  $16 = $1($11);
  $20 = $0($11);
  $12 = ~~Math_fround($7_1 + Math_fround(Math_fround(global$6 * global$2) / Math_fround(117.0)));
  $15 = ($12 | 0) >= 0 ? $12 : 0;
  while (1) {
   if (($1_1 | 0) > ($15 | 0)) {
    $11 = Math_fround(Math_fround(Math_fround(Math_fround($15 | 0) + Math_fround(.5)) - global$4) / Math_fround(global$6 * global$2));
    $4 = Math_fround(Math_fround(1.0) / $11);
    $3_1 = Math_fround($4 / global$2);
    $23 = Math_fround($3_1 * global$8);
    $2_1 = Math_fround(Math_fround(.5) - global$3);
    $6_1 = Math_fround(Math_fround(global$5 + Math_fround($4 * global$9)) + Math_fround($2_1 * $23));
    $5_1 = Math_fround($3_1 * global$9);
    $7_1 = Math_fround(Math_fround(global$7 - Math_fround($4 * global$8)) + Math_fround($2_1 * $5_1));
    $17 = ~~Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($4 + Math_fround(-21.0)) * Math_fround(3.5)), Math_fround(0.0))), Math_fround(208.0))) >>> 0;
    $18 = Math_imul($0_1, $15) << 2;
    $21 = 0;
    while (1) {
     if (($0_1 | 0) > ($21 | 0)) {
      $13 = (~~Math_fround(Math_fround($6_1 * Math_fround(32.0)) + Math_fround(1024.0)) & 2047) + ((~~Math_fround(Math_fround($7_1 * Math_fround(32.0)) + Math_fround(1024.0)) & 2047) << 11) | 0;
      $12 = HEAP32[($13 << 2) + 33619968 >> 2];
      $13 = HEAPU8[$13 + 56623104 | 0];
      if ($13) {
       $13 = 256 - $13 | 0;
       $12 = Math_imul($13, $12 & 65280) >>> 8 & 65280 | (Math_imul($13, $12 & 16711935) >>> 8 & 16711935 | -16777216);
      }
      if ($17) {
       $13 = 256 - $17 | 0;
       $12 = Math_imul($13, $12 & 65280) + Math_imul($17, 33280) >>> 8 & 65280 | (Math_imul($13, $12 & 16711935) + Math_imul($17, 12583077) >>> 8 & 16711935 | -16777216);
      }
      $24 = $18 + 65536 | 0;
      $19 = Math_fround($7_1 - $9);
      $14 = Math_fround($6_1 - $8);
      if (Math_fround(Math_abs($19)) < Math_fround(4.699999809265137) & Math_fround(Math_abs($14)) < Math_fround(5.400000095367432)) {
       $4 = Math_fround(Math_fround($14 - Math_fround($10 * Math_fround(1.149999976158142))) + Math_fround(-.8199999928474426));
       $2_1 = Math_fround(Math_fround($19 - Math_fround($10 * Math_fround(.6399999856948853))) + Math_fround(-.49000000953674316));
       $3_1 = Math_fround(-$20);
       $2_1 = Math_fround(Math_fround(1.0) - Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround(Math_fround(1.2400000095367432) - Math_fround(Math_max(Math_fround(Math_fround(Math_abs(Math_fround(Math_fround($16 * $4) + Math_fround($20 * $2_1)))) * Math_fround(.7760000228881836)), Math_fround(Math_fround(Math_abs(Math_fround(Math_fround($3_1 * $4) + Math_fround($16 * $2_1)))) * Math_fround(.5799999833106995))))) * Math_fround(1.4800000190734863)), Math_fround(0.0))), Math_fround(.4300000071525574))));
       $22 = Math_fround(Math_fround($16 * $14) + Math_fround($20 * $19));
       $14 = Math_fround(Math_fround($3_1 * $14) + Math_fround($16 * $19));
       $4 = Math_fround(Math_fround(Math_fround($22 * $22) * Math_fround(.36000001430511475)) + Math_fround(Math_fround($14 * $14) * Math_fround(.3199999928474426)));
       $3_1 = Math_fround(Math_ceil($14));
       $3_1 = Math_fround(Math_abs(Math_fround($14 - ($14 >= Math_fround($3_1 + Math_fround(-.5)) ? $3_1 : Math_fround($3_1 + Math_fround(-1.0))))));
       $3_1 = Math_fround(Math_fround(Math_max(Math_fround(Math_fround(1.0) - Math_fround(Math_fround(Math_abs(Math_fround(Math_fround(Math_abs($22)) + Math_fround(-1.0299999713897705)))) * Math_fround(2.4000000953674316))), Math_fround(0.0))) * Math_fround(Math_max(Math_fround(Math_fround(1.0) - Math_fround($3_1 + $3_1)), Math_fround(0.0))));
       if (Math_fround(Math_abs($14)) < Math_fround(1.5)) {
        $2_1 = Math_fround($2_1 - Math_fround(Math_fround($3_1 * Math_fround(.4699999988079071)) / Math_fround(Math_fround($10 * Math_fround(3.0)) + Math_fround(1.0))))
       }
       $2_1 = Math_fround($2_1 - Math_fround(Math_fround(Math_max(Math_fround(Math_fround(.5299999713897705) - Math_fround($4 * Math_fround(.23999999463558197))), Math_fround(0.0))) / Math_fround(Math_fround($10 + $10) + Math_fround(1.0))));
       if ($2_1 < Math_fround(1.0)) {
        $13 = ~~Math_fround(Math_fround(Math_max($2_1, Math_fround(.1599999964237213))) * Math_fround(256.0)) >>> 0;
        $12 = Math_imul($13, $12 & 65280) >>> 8 & 65280 | (Math_imul($13, $12 & 16711935) >>> 8 & 16711935 | -16777216);
       }
      }
      HEAP32[$24 >> 2] = $12;
      HEAPF32[$18 + 16842752 >> 2] = $11;
      $21 = $21 + 1 | 0;
      $6_1 = Math_fround($6_1 + $23);
      $7_1 = Math_fround($7_1 + $5_1);
      $18 = $18 + 4 | 0;
      continue;
     }
     break;
    };
    $15 = $15 + 1 | 0;
    continue;
   }
   break;
  };
 }
 
 function $5($0_1, $1_1, $2_1) {
  $0_1 = Math_fround($0_1);
  $1_1 = Math_fround($1_1);
  $2_1 = Math_fround($2_1);
  var $3_1 = Math_fround(0), $4 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8 = Math_fround(0), $9 = Math_fround(0), $10 = 0, $11 = 0;
  $7_1 = $1($2_1);
  $2_1 = $0($2_1);
  $6_1 = -1;
  while (1) {
   if (($6_1 | 0) <= 1) {
    $3_1 = Math_fround($6_1 | 0);
    $10 = ~~Math_fround(Math_fround(Math_fround($0_1 + Math_fround(Math_fround($3_1 * $7_1) * Math_fround(1.0290000438690186))) * Math_fround(32.0)) + Math_fround(1024.0));
    $11 = ~~Math_fround(Math_fround(Math_fround($1_1 + Math_fround(Math_fround($3_1 * $2_1) * Math_fround(1.0290000438690186))) * Math_fround(32.0)) + Math_fround(1024.0));
    $4 = -9;
    while (1) {
     if (($4 | 0) <= 9) {
      $5_1 = -9;
      while (1) {
       if (($5_1 | 0) <= 9) {
        $3_1 = Math_fround($4 | 0);
        $8 = Math_fround($5_1 | 0);
        $9 = Math_fround(Math_fround(Math_fround(-$2_1) * $3_1) + Math_fround($7_1 * $8));
        $3_1 = Math_fround(Math_abs(Math_fround(Math_fround($7_1 * $3_1) + Math_fround($2_1 * $8))));
        if (!(Math_fround(Math_abs($9)) > Math_fround(2.75) | $3_1 > Math_fround(6.5))) {
         HEAP8[(($4 + $10 & 2047) + 56623104 | 0) + (($5_1 + $11 & 2047) << 11) | 0] = Math_fround(Math_abs(Math_fround($9 + Math_fround($3_1 * Math_fround(.1599999964237213))))) < Math_fround(1.5199999809265137) ? 66 : 22
        }
        $5_1 = $5_1 + 1 | 0;
        continue;
       }
       break;
      };
      $4 = $4 + 1 | 0;
      continue;
     }
     break;
    };
    $6_1 = $6_1 + 2 | 0;
    continue;
   }
   break;
  };
 }
 
 function $6($0_1, $1_1, $2_1, $3_1, $4, $5_1, $6_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  $4 = Math_fround($4);
  $5_1 = Math_fround($5_1);
  $6_1 = Math_fround($6_1);
  var $7_1 = 0, $8 = 0, $9 = Math_fround(0), $10 = Math_fround(0), $11 = 0, $12 = Math_fround(0), $13 = 0, $14 = 0, $15 = Math_fround(0), $16 = 0, $17 = Math_fround(0), $18 = Math_fround(0), $19 = 0, $20 = 0, $21 = Math_fround(0), $22 = Math_fround(0), $23 = Math_fround(0), $24 = 0, $25 = Math_fround(0), $26 = Math_fround(0), $27 = Math_fround(0), $28 = Math_fround(0), $29 = Math_fround(0), $30 = Math_fround(0), $31 = 0, $32 = Math_fround(0), $33 = Math_fround(0), $34 = Math_fround(0), $35 = Math_fround(0), $36 = 0, $37 = 0, $38 = 0, $39 = Math_fround(0), $40 = Math_fround(0), $41 = Math_fround(0), $42 = 0, $43 = Math_fround(0), $44 = Math_fround(0), $45 = Math_fround(0), $46 = Math_fround(0), $47 = Math_fround(0), $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0), $51 = Math_fround(0), $52 = 0;
  $32 = $1($5_1);
  $33 = $0($5_1);
  $34 = $1($6_1);
  $35 = $0($6_1);
  $0_1 = ($0_1 << 5) + 50397184 | 0;
  while (1) {
   if (($1_1 | 0) > ($36 | 0)) {
    $10 = Math_fround(0.0);
    $7_1 = 0;
    while (1) {
     if (($7_1 | 0) < 3) {
      block : {
       $8 = Math_imul($7_1, 10) + $0_1 | 0;
       $5_1 = Math_fround(Math_fround(HEAP16[$8 >> 1]) * Math_fround(.00390625));
       $9 = Math_fround(Math_fround(HEAP16[$8 + 2 >> 1]) * Math_fround(.00390625));
       $17 = Math_fround(Math_fround(HEAP16[$8 + 4 >> 1]) * Math_fround(.00390625));
       $6_1 = Math_fround(Math_fround($9 * $35) + Math_fround($17 * $34));
       $18 = Math_fround(Math_fround(Math_fround($2_1 - global$5) + Math_fround($32 * $5_1)) - Math_fround($33 * $6_1));
       $6_1 = Math_fround(Math_fround(Math_fround($4 - global$7) + Math_fround($33 * $5_1)) + Math_fround($32 * $6_1));
       $15 = Math_fround(Math_fround($18 * global$9) - Math_fround($6_1 * global$8));
       if ($15 < Math_fround(.3100000023841858)) {
        $10 = Math_fround(-1.0e3);
        break block;
       }
       $5_1 = Math_fround(Math_fround(1.0) / $15);
       $12 = Math_fround(global$2 * $5_1);
       $6_1 = Math_fround(global$3 + Math_fround($12 * Math_fround(Math_fround($18 * global$8) + Math_fround($6_1 * global$9))));
       $9 = Math_fround(global$4 - Math_fround($12 * Math_fround(Math_fround(Math_fround($3_1 - global$6) + Math_fround($34 * $9)) - Math_fround($35 * $17))));
       $10 = Math_fround($10 + $15);
       if ($7_1) {
        if (($7_1 | 0) == 1) {
         $26 = $6_1;
         $27 = $9;
         $43 = $5_1;
        } else {
         $28 = $6_1;
         $29 = $9;
         $44 = $5_1;
        }
       } else {
        $21 = $6_1;
        $22 = $9;
        $30 = $5_1;
       }
       $7_1 = $7_1 + 1 | 0;
       continue;
      }
     }
     break;
    };
    if (!($10 <= Math_fround(0.0))) {
     __inlined_func$4 : {
      $8 = HEAP32[$0_1 + 6 >> 2] & 16777215;
      $11 = HEAP32[$0_1 + 16 >> 2] & 16777215;
      $19 = HEAP32[$0_1 + 26 >> 2] & 16777215;
      $20 = ~~Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround($10 * Math_fround(.3330000042915344)) + Math_fround(-28.0)) * Math_fround(1.4800000190734863)), Math_fround(135.0))), Math_fround(0.0))) >>> 0;
      $24 = HEAPU8[$0_1 + 9 | 0];
      $6_1 = Math_fround($27 - $22);
      $9 = Math_fround($28 - $21);
      $10 = Math_fround($26 - $21);
      $12 = Math_fround($29 - $22);
      $5_1 = Math_fround(Math_fround($6_1 * $9) - Math_fround($10 * $12));
      if ($5_1 < Math_fround(.11999999731779099)) {
       break __inlined_func$4
      }
      $7_1 = global$0 - 1 | 0;
      $16 = ~~Math_fround(Math_max(Math_fround(Math_max($26, $28)), $21));
      $37 = ($7_1 | 0) < ($16 | 0) ? $7_1 : $16;
      $7_1 = ~~Math_fround(Math_ceil(Math_fround(Math_min(Math_fround(Math_min($26, $28)), $21))));
      $16 = ($7_1 | 0) >= 0 ? $7_1 : 0;
      if (($37 | 0) < ($16 | 0)) {
       break __inlined_func$4
      }
      $7_1 = global$1 - 1 | 0;
      $13 = ~~Math_fround(Math_max(Math_fround(Math_max($27, $29)), $22));
      $38 = ($7_1 | 0) < ($13 | 0) ? $7_1 : $13;
      $7_1 = ~~Math_fround(Math_ceil(Math_fround(Math_min(Math_fround(Math_min($27, $29)), $22))));
      $7_1 = ($7_1 | 0) >= 0 ? $7_1 : 0;
      if (($38 | 0) < ($7_1 | 0)) {
       break __inlined_func$4
      }
      $15 = Math_fround(($8 & 255) >>> 0);
      $45 = Math_fround(Math_fround(($11 & 255) >>> 0) - $15);
      $17 = Math_fround(($8 >>> 8 & 255) >>> 0);
      $46 = Math_fround(Math_fround(($11 >>> 8 & 255) >>> 0) - $17);
      $18 = Math_fround($8 >>> 16 >>> 0);
      $47 = Math_fround(Math_fround($11 >>> 16 >>> 0) - $18);
      $12 = Math_fround(Math_fround(-$12) / $5_1);
      $23 = Math_fround(Math_fround($16 | 0) - $21);
      $39 = Math_fround($9 / $5_1);
      $25 = Math_fround(Math_fround($7_1 | 0) - $22);
      $9 = Math_fround(Math_fround($12 * $23) + Math_fround($39 * $25));
      $40 = Math_fround($6_1 / $5_1);
      $6_1 = Math_fround($40 * $23);
      $23 = Math_fround(Math_fround(-$10) / $5_1);
      $10 = Math_fround($6_1 + Math_fround($23 * $25));
      $31 = ($8 | 0) == ($11 | 0);
      if ($31) {
       $31 = ($11 | 0) == ($19 | 0)
      }
      $25 = Math_fround(Math_fround(($19 & 255) >>> 0) - $15);
      $48 = Math_fround(Math_fround(($19 >>> 8 & 255) >>> 0) - $17);
      $49 = Math_fround(Math_fround($19 >>> 16 >>> 0) - $18);
      $50 = Math_fround($43 - $30);
      $51 = Math_fround($44 - $30);
      $11 = 256 - $20 | 0;
      $19 = Math_imul($11, $8 & 65280) + Math_imul($20, 33280) >>> 8 & 65280 | (Math_imul($11, $8 & 16711935) + Math_imul($20, 12583077) >>> 8 & 16711935 | -16777216);
      while (1) {
       if (($7_1 | 0) <= ($38 | 0)) {
        $5_1 = $9;
        $6_1 = $10;
        $13 = $16 + Math_imul(global$0, $7_1) << 2;
        $11 = $16;
        while (1) {
         if (($11 | 0) <= ($37 | 0)) {
          block3 : {
           if ($6_1 < Math_fround(-7.999999797903001e-05) | $5_1 < Math_fround(-7.999999797903001e-05) | Math_fround($5_1 + $6_1) > Math_fround(1.0000799894332886)) {
            break block3
           }
           $41 = Math_fround(Math_fround($30 + Math_fround($5_1 * $50)) + Math_fround($6_1 * $51));
           if ($41 <= HEAPF32[$13 + 16842752 >> 2]) {
            break block3
           }
           if ($31) {
            $8 = $19
           } else {
            $8 = 256 - $20 | 0;
            $14 = ~~Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($15 + Math_fround($45 * $5_1)) + Math_fround($25 * $6_1)), Math_fround(0.0))), Math_fround(255.0))) >>> 0 | ~~Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($17 + Math_fround($46 * $5_1)) + Math_fround($48 * $6_1)), Math_fround(0.0))), Math_fround(255.0))) >>> 0 << 8 | ~~Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($18 + Math_fround($47 * $5_1)) + Math_fround($49 * $6_1)), Math_fround(0.0))), Math_fround(255.0))) >>> 0 << 16;
            $8 = Math_imul($8, $14 & 65280) + Math_imul($20, 33280) >>> 8 & 65280 | (Math_imul($8, $14 & 16711935) + Math_imul($20, 12583077) >>> 8 & 16711935 | -16777216);
           }
           $14 = $13 + 65536 | 0;
           $52 = $14;
           if ($24) {
            $42 = 256 - $24 | 0;
            $14 = HEAP32[$14 >> 2];
            $8 = Math_imul($42, $14 & 65280) + Math_imul($8 & 65280, $24) >>> 8 & 65280 | (Math_imul($42, $14 & 16711935) + Math_imul($8 & 16711935, $24) >>> 8 & 16711935 | -16777216);
           }
           HEAP32[$52 >> 2] = $8;
           HEAPF32[$13 + 16842752 >> 2] = $41;
          }
          $11 = $11 + 1 | 0;
          $5_1 = Math_fround($5_1 + $12);
          $6_1 = Math_fround($6_1 + $40);
          $13 = $13 + 4 | 0;
          continue;
         }
         break;
        };
        $7_1 = $7_1 + 1 | 0;
        $9 = Math_fround($9 + $39);
        $10 = Math_fround($10 + $23);
        continue;
       }
       break;
      };
     }
    }
    $36 = $36 + 1 | 0;
    $0_1 = $0_1 + 32 | 0;
    continue;
   }
   break;
  };
 }
 
 function $7() {
  wasm2js_memory_fill(56623104, 0, 4194304);
 }
 
 function __wasm_i64_mul($0_1, $1_1, $2_1, $3_1) {
  var $4 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8 = 0, $9 = 0;
  $4 = $2_1 >>> 16 | 0;
  $5_1 = $0_1 >>> 16 | 0;
  $9 = Math_imul($4, $5_1);
  $6_1 = $2_1 & 65535;
  $7_1 = $0_1 & 65535;
  $8 = Math_imul($6_1, $7_1);
  $5_1 = ($8 >>> 16 | 0) + Math_imul($5_1, $6_1) | 0;
  $4 = ($5_1 & 65535) + Math_imul($4, $7_1) | 0;
  i64toi32_i32$HIGH_BITS = (Math_imul($1_1, $2_1) + $9 | 0) + Math_imul($0_1, $3_1) + ($5_1 >>> 16) + ($4 >>> 16) | 0;
  return $8 & 65535 | $4 << 16;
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
  "view": $3, 
  "track": $5, 
  "clearTracks": $7, 
  "visible": $2, 
  "draw": $6, 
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
export var view = retasmFunc.view;
export var track = retasmFunc.track;
export var clearTracks = retasmFunc.clearTracks;
export var visible = retasmFunc.visible;
export var draw = retasmFunc.draw;
export var memory = retasmFunc.memory;
