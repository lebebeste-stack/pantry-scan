//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof String.prototype.endsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'endsWith', {value: function (searchString, position) {
    var subjectString = this.toString();
    if (position === undefined || position > subjectString.length) {
      position = subjectString.length;
    }
    position -= searchString.length;
    var lastIndex = subjectString.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  }});
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
//endregion
//region block: imports
var imul_0 = Math.imul;
var isView = ArrayBuffer.isView;
var clz32 = Math.clz32;
//endregion
//region block: pre-declaration
initMetadataForInterface(CharSequence, 'CharSequence');
initMetadataForInterface(Comparable, 'Comparable');
initMetadataForClass(Number_0, 'Number');
initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
initMetadataForClass(IrLinkageError, 'IrLinkageError', VOID, Error_0);
initMetadataForClass(asSequence$$inlined$Sequence$1);
initMetadataForClass(asIterable$$inlined$Iterable$1);
initMetadataForCompanion(Companion);
initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
initMetadataForInterface(Collection, 'Collection');
initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForInterface(MutableIterable, 'MutableIterable');
initMetadataForCompanion(Companion_0);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_1);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Number_0, Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForObject(Digit, 'Digit');
initMetadataForObject(Letter, 'Letter');
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, MutableIterable, Collection]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtList, MutableIterable, Collection]);
initMetadataForInterface(RandomAccess, 'RandomAccess');
initMetadataForClass(SubList, 'SubList', VOID, AbstractMutableList, [AbstractMutableList, RandomAccess]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [AbstractMap, KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtSet, MutableIterable, Collection]);
initMetadataForCompanion(Companion_2);
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, KtList, MutableIterable, Collection, RandomAccess]);
initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [AbstractMutableMap, KtMap]);
initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [MutableIterable, Collection, AbstractMutableCollection]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, MutableIterable, Collection, AbstractMutableSet]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashMapValuesDefault$iterator$1);
initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [AbstractMutableSet, KtSet, MutableIterable, Collection]);
initMetadataForCompanion(Companion_3);
initMetadataForClass(Itr, 'Itr');
initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
function containsAllEntries(m) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(m, Collection)) {
      tmp = m.q();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = m.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.l6(entry);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
initMetadataForInterface(InternalMap, 'InternalMap');
initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [HashMap, KtMap]);
initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [HashSet, KtSet, MutableIterable, Collection]);
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForInterface(KProperty1, 'KProperty1');
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
initMetadataForCompanion(Companion_4);
initMetadataForClass(Regex, 'Regex');
initMetadataForClass(MatchGroup, 'MatchGroup');
initMetadataForInterface(MatchNamedGroupCollection, 'MatchNamedGroupCollection', VOID, VOID, [Collection]);
initMetadataForClass(findNext$1$groups$1, VOID, VOID, AbstractCollection, [MatchNamedGroupCollection, AbstractCollection]);
initMetadataForClass(findNext$1);
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [AbstractCollection, KtList]);
initMetadataForClass(SubList_0, 'SubList', VOID, AbstractList, [AbstractList, RandomAccess]);
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
initMetadataForCompanion(Companion_5);
initMetadataForClass(AbstractMap$values$1$iterator$1);
initMetadataForCompanion(Companion_6);
initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
initMetadataForCompanion(Companion_7);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(ReversedListReadOnly$listIterator$1);
initMetadataForClass(ReversedListReadOnly, 'ReversedListReadOnly', VOID, AbstractList);
initMetadataForClass(TransformingSequence$iterator$1);
initMetadataForClass(TransformingSequence, 'TransformingSequence');
initMetadataForClass(GeneratorSequence$iterator$1);
initMetadataForClass(GeneratorSequence, 'GeneratorSequence');
initMetadataForInterface(DropTakeSequence, 'DropTakeSequence');
initMetadataForClass(TakeSequence$iterator$1);
initMetadataForClass(TakeSequence, 'TakeSequence', VOID, VOID, [DropTakeSequence]);
initMetadataForObject(EmptySequence, 'EmptySequence', VOID, VOID, [DropTakeSequence]);
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForCompanion(Companion_8);
initMetadataForClass(IntProgression, 'IntProgression');
initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
initMetadataForCompanion(Companion_9);
initMetadataForClass(DelimitedRangesSequence$iterator$1);
initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
initMetadataForObject(State, 'State');
initMetadataForClass(LinesIterator, 'LinesIterator');
initMetadataForClass(lineSequence$$inlined$Sequence$1);
initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
initMetadataForClass(Pair, 'Pair');
initMetadataForClass(Entry_0, 'Entry');
initMetadataForClass(How, 'How', VOID, Enum);
initMetadataForClass(Match, 'Match');
initMetadataForClass(Term, 'Term');
initMetadataForClass(Near, 'Near');
initMetadataForClass(Learned, 'Learned');
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(FoodLexicon, 'FoodLexicon');
initMetadataForClass(Kind, 'Kind', VOID, Enum);
initMetadataForClass(Mark, 'Mark');
initMetadataForClass(State_0, 'State', VOID, Enum);
initMetadataForClass(Heard, 'Heard');
initMetadataForClass(Reading, 'Reading', Reading);
initMetadataForClass(Found, 'Found');
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(FoodListener, 'FoodListener');
initMetadataForCompanion(Companion_10);
initMetadataForClass(Region, 'Region', VOID, Enum);
initMetadataForClass(Item, 'Item');
initMetadataForClass(Shelf, 'Shelf');
initMetadataForObject(Pantry, 'Pantry');
initMetadataForClass(Item_0, 'Item');
initMetadataForObject(RecipeBook, 'RecipeBook');
initMetadataForObject(Math_0, 'Math');
initMetadataForClass(Ingredient, 'Ingredient');
initMetadataForObject(SpokenNumbers, 'SpokenNumbers');
//endregion
function CharSequence() {
}
function Comparable() {
}
function Number_0() {
}
function throwIrLinkageError(message) {
  throw new IrLinkageError(message);
}
function IrLinkageError(message) {
  Error_init_$Init$_0(message, this);
  captureStack(this, IrLinkageError);
}
function single(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.length) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('Array is empty.');
    case 1:
      tmp = _this__u8e3s4[0];
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
  }
  return tmp;
}
function indexOf(_this__u8e3s4, element) {
  if (element == null) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (_this__u8e3s4[index] == null) {
          return index;
        }
      }
       while (inductionVariable <= last);
  } else {
    var inductionVariable_0 = 0;
    var last_0 = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (equals(element, _this__u8e3s4[index_0])) {
          return index_0;
        }
      }
       while (inductionVariable_0 <= last_0);
  }
  return -1;
}
function toSet(_this__u8e3s4) {
  switch (_this__u8e3s4.length) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4[0]);
    default:
      return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.length)));
  }
}
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function toCollection(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var item = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    destination.g(item);
  }
  return destination;
}
function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.h(prefix);
  var count = 0;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  $l$loop: while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    count = count + 1 | 0;
    if (count > 1) {
      buffer.h(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.h(truncated);
  }
  buffer.h(postfix);
  return buffer;
}
function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.h(prefix);
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    count = count + 1 | 0;
    if (count > 1) {
      buffer.h(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.h(truncated);
  }
  buffer.h(postfix);
  return buffer;
}
function take(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  if (isInterface(_this__u8e3s4, Collection)) {
    if (n >= _this__u8e3s4.l())
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(first(_this__u8e3s4));
  }
  var count = 0;
  var list = ArrayList_init_$Create$_0(n);
  var _iterator__ex2g4s = _this__u8e3s4.i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    list.g(item);
    count = count + 1 | 0;
    if (count === n)
      break $l$loop;
  }
  return optimizeReadOnlyList(list);
}
function firstOrNull(_this__u8e3s4) {
  return _this__u8e3s4.q() ? null : _this__u8e3s4.p(0);
}
function toHashSet(_this__u8e3s4) {
  return toCollection_0(_this__u8e3s4, HashSet_init_$Create$_0(mapCapacity(collectionSizeOrDefault(_this__u8e3s4, 12))));
}
function plus(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection)) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.l() + elements.l() | 0);
    result.r(_this__u8e3s4);
    result.r(elements);
    return result;
  } else {
    var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
    addAll(result_0, elements);
    return result_0;
  }
}
function getOrNull(_this__u8e3s4, index) {
  return (0 <= index ? index < _this__u8e3s4.l() : false) ? _this__u8e3s4.p(index) : null;
}
function contains(_this__u8e3s4, element) {
  if (isInterface(_this__u8e3s4, Collection))
    return _this__u8e3s4.s(element);
  return indexOf_0(_this__u8e3s4, element) >= 0;
}
function lastOrNull(_this__u8e3s4) {
  return _this__u8e3s4.q() ? null : _this__u8e3s4.p(_this__u8e3s4.l() - 1 | 0);
}
function toList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.p(0);
        } else {
          tmp_0 = _this__u8e3s4.i().k();
        }

        tmp = listOf(tmp_0);
        break;
      default:
        tmp = toMutableList(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
}
function toSet_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptySet();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.p(0);
        } else {
          tmp_0 = _this__u8e3s4.i().k();
        }

        tmp = setOf(tmp_0);
        break;
      default:
        tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.l())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
}
function drop(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return toList(_this__u8e3s4);
  var list;
  if (isInterface(_this__u8e3s4, Collection)) {
    var resultSize = _this__u8e3s4.l() - n | 0;
    if (resultSize <= 0)
      return emptyList();
    if (resultSize === 1)
      return listOf(last(_this__u8e3s4));
    list = ArrayList_init_$Create$_0(resultSize);
    if (isInterface(_this__u8e3s4, KtList)) {
      if (isInterface(_this__u8e3s4, RandomAccess)) {
        var inductionVariable = n;
        var last_0 = _this__u8e3s4.l();
        if (inductionVariable < last_0)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            list.g(_this__u8e3s4.p(index));
          }
           while (inductionVariable < last_0);
      } else {
        // Inline function 'kotlin.collections.iterator' call
        var _iterator__ex2g4s = _this__u8e3s4.t(n);
        while (_iterator__ex2g4s.j()) {
          var item = _iterator__ex2g4s.k();
          list.g(item);
        }
      }
      return list;
    }
  } else {
    list = ArrayList_init_$Create$();
  }
  var count = 0;
  var _iterator__ex2g4s_0 = _this__u8e3s4.i();
  while (_iterator__ex2g4s_0.j()) {
    var item_0 = _iterator__ex2g4s_0.k();
    if (count >= n)
      list.g(item_0);
    else {
      count = count + 1 | 0;
    }
  }
  return optimizeReadOnlyList(list);
}
function first(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first_0(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.i();
    if (!iterator.j())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.k();
  }
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.l() <= 1)
      return toList(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sortWith(this_0, comparator);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList_0(_this__u8e3s4);
  sortWith_0(this_1, comparator);
  return this_1;
}
function toCollection_0(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    destination.g(item);
  }
  return destination;
}
function indexOf_0(_this__u8e3s4, element) {
  if (isInterface(_this__u8e3s4, KtList))
    return _this__u8e3s4.u(element);
  var index = 0;
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    checkIndexOverflow(index);
    if (equals(element, item))
      return index;
    index = index + 1 | 0;
  }
  return -1;
}
function toMutableList(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function toMutableList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList(_this__u8e3s4);
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function last(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return last_0(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.i();
    if (!iterator.j())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var last = iterator.k();
    while (iterator.j())
      last = iterator.k();
    return last;
  }
}
function first_0(_this__u8e3s4) {
  if (_this__u8e3s4.q())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.p(0);
}
function last_0(_this__u8e3s4) {
  if (_this__u8e3s4.q())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.p(get_lastIndex_0(_this__u8e3s4));
}
function asSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new asSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function minOrNull(_this__u8e3s4) {
  var iterator = _this__u8e3s4.i();
  if (!iterator.j())
    return null;
  var min = iterator.k();
  while (iterator.j()) {
    var e = iterator.k();
    if (compareTo(min, e) > 0)
      min = e;
  }
  return min;
}
function asSequence$$inlined$Sequence$1($this_asSequence) {
  this.v_1 = $this_asSequence;
}
protoOf(asSequence$$inlined$Sequence$1).i = function () {
  return this.v_1.i();
};
function until(_this__u8e3s4, to) {
  if (to <= -2147483648)
    return Companion_getInstance_8().w_1;
  return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
}
function coerceAtMost(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function downTo(_this__u8e3s4, to) {
  return Companion_instance_9.x(_this__u8e3s4, to, -1);
}
function coerceAtMost_0(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function coerceAtLeast(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function toList_0(_this__u8e3s4) {
  var it = _this__u8e3s4.i();
  if (!it.j())
    return emptyList();
  var element = it.k();
  if (!it.j())
    return listOf(element);
  var dst = ArrayList_init_$Create$();
  dst.g(element);
  while (it.j()) {
    dst.g(it.k());
  }
  return dst;
}
function map(_this__u8e3s4, transform) {
  return new TransformingSequence(_this__u8e3s4, transform);
}
function asIterable(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
}
function take_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp;
  if (n === 0) {
    tmp = emptySequence();
  } else {
    if (isInterface(_this__u8e3s4, DropTakeSequence)) {
      tmp = _this__u8e3s4.y(n);
    } else {
      tmp = new TakeSequence(_this__u8e3s4, n);
    }
  }
  return tmp;
}
function asIterable$$inlined$Iterable$1($this_asIterable) {
  this.z_1 = $this_asIterable;
}
protoOf(asIterable$$inlined$Iterable$1).i = function () {
  return this.z_1.i();
};
function minus(_this__u8e3s4, elements) {
  var other = convertToListIfNotCollection(elements);
  if (other.q())
    return toSet_0(_this__u8e3s4);
  if (isInterface(other, KtSet)) {
    // Inline function 'kotlin.collections.filterNotTo' call
    var destination = LinkedHashSet_init_$Create$();
    var _iterator__ex2g4s = _this__u8e3s4.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!other.s(element)) {
        destination.g(element);
      }
    }
    return destination;
  }
  var result = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  result.a1(other);
  return result;
}
function firstOrNull_0(_this__u8e3s4) {
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(_this__u8e3s4) === 0) {
    tmp = null;
  } else {
    tmp = charSequenceGet(_this__u8e3s4, 0);
  }
  return tmp;
}
function getOrNull_0(_this__u8e3s4, index) {
  return (0 <= index ? index <= (charSequenceLength(_this__u8e3s4) - 1 | 0) : false) ? charSequenceGet(_this__u8e3s4, index) : null;
}
function last_1(_this__u8e3s4) {
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(_this__u8e3s4) === 0)
    throw NoSuchElementException_init_$Create$_0('Char sequence is empty.');
  return charSequenceGet(_this__u8e3s4, get_lastIndex_1(_this__u8e3s4));
}
function drop_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return substring_0(_this__u8e3s4, coerceAtMost_0(n, _this__u8e3s4.length));
}
function _Char___init__impl__6a9atx(value) {
  return value;
}
function _get_value__a43j40($this) {
  return $this;
}
function Char__compareTo_impl_ypi4mb($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__compareTo_impl_ypi4mb_0($this, other) {
  return Char__compareTo_impl_ypi4mb($this.b1_1, other instanceof Char ? other.b1_1 : THROW_CCE());
}
function Char__minus_impl_a2frrh($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__toInt_impl_vasixd($this) {
  return _get_value__a43j40($this);
}
function toString($this) {
  // Inline function 'kotlin.js.unsafeCast' call
  return String.fromCharCode(_get_value__a43j40($this));
}
function Char__equals_impl_x6719k($this, other) {
  if (!(other instanceof Char))
    return false;
  return _get_value__a43j40($this) === _get_value__a43j40(other.b1_1);
}
function Char__hashCode_impl_otmys($this) {
  return _get_value__a43j40($this);
}
function Companion() {
  Companion_instance = this;
  this.c1_1 = _Char___init__impl__6a9atx(0);
  this.d1_1 = _Char___init__impl__6a9atx(65535);
  this.e1_1 = _Char___init__impl__6a9atx(55296);
  this.f1_1 = _Char___init__impl__6a9atx(56319);
  this.g1_1 = _Char___init__impl__6a9atx(56320);
  this.h1_1 = _Char___init__impl__6a9atx(57343);
  this.i1_1 = _Char___init__impl__6a9atx(55296);
  this.j1_1 = _Char___init__impl__6a9atx(57343);
  this.k1_1 = 2;
  this.l1_1 = 16;
}
var Companion_instance;
function Companion_getInstance() {
  if (Companion_instance == null)
    new Companion();
  return Companion_instance;
}
function Char(value) {
  Companion_getInstance();
  this.b1_1 = value;
}
protoOf(Char).m1 = function (other) {
  return Char__compareTo_impl_ypi4mb(this.b1_1, other);
};
protoOf(Char).d = function (other) {
  return Char__compareTo_impl_ypi4mb_0(this, other);
};
protoOf(Char).toString = function () {
  return toString(this.b1_1);
};
protoOf(Char).equals = function (other) {
  return Char__equals_impl_x6719k(this.b1_1, other);
};
protoOf(Char).hashCode = function () {
  return Char__hashCode_impl_otmys(this.b1_1);
};
function KtList() {
}
function Collection() {
}
function Entry() {
}
function KtMap() {
}
function KtSet() {
}
function MutableIterable() {
}
function Companion_0() {
}
var Companion_instance_0;
function Companion_getInstance_0() {
  return Companion_instance_0;
}
function Enum(name, ordinal) {
  this.w1_1 = name;
  this.x1_1 = ordinal;
}
protoOf(Enum).y1 = function (other) {
  return compareTo(this.x1_1, other.x1_1);
};
protoOf(Enum).d = function (other) {
  return this.y1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.w1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_1() {
  Companion_instance_1 = this;
  this.z1_1 = new Long(0, -2147483648);
  this.a2_1 = new Long(-1, 2147483647);
  this.b2_1 = 8;
  this.c2_1 = 64;
}
var Companion_instance_1;
function Companion_getInstance_1() {
  if (Companion_instance_1 == null)
    new Companion_1();
  return Companion_instance_1;
}
function Long(low, high) {
  Companion_getInstance_1();
  Number_0.call(this);
  this.d2_1 = low;
  this.e2_1 = high;
}
protoOf(Long).f2 = function (other) {
  return compare(this, other);
};
protoOf(Long).d = function (other) {
  return this.f2(other instanceof Long ? other : THROW_CCE());
};
protoOf(Long).toString = function () {
  return toStringImpl(this, 10);
};
protoOf(Long).equals = function (other) {
  var tmp;
  if (other instanceof Long) {
    tmp = equalsLong(this, other);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Long).hashCode = function () {
  return hashCode(this);
};
protoOf(Long).valueOf = function () {
  return toNumber(this);
};
function abs(_this__u8e3s4) {
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (_this__u8e3s4 < 0) {
    // Inline function 'kotlin.js.internal.unaryMinus' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = -_this__u8e3s4;
  } else {
    tmp = _this__u8e3s4;
  }
  return tmp;
}
function implement(interfaces) {
  var maxSize = 1;
  var masks = [];
  var inductionVariable = 0;
  var last = interfaces.length;
  while (inductionVariable < last) {
    var i = interfaces[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var currentSize = maxSize;
    var tmp0_elvis_lhs = i.prototype.$imask$;
    var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
    if (!(imask == null)) {
      masks.push(imask);
      currentSize = imask.length;
    }
    var iid = i.$metadata$.iid;
    var tmp;
    if (iid == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = bitMaskWith(iid);
    }
    var iidImask = tmp;
    if (!(iidImask == null)) {
      masks.push(iidImask);
      currentSize = Math.max(currentSize, iidImask.length);
    }
    if (currentSize > maxSize) {
      maxSize = currentSize;
    }
  }
  return compositeBitMask(maxSize, masks);
}
function bitMaskWith(activeBit) {
  var numberIndex = activeBit >> 5;
  var intArray = new Int32Array(numberIndex + 1 | 0);
  var positionInNumber = activeBit & 31;
  var numberWithSettledBit = 1 << positionInNumber;
  intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
  return intArray;
}
function compositeBitMask(capacity, masks) {
  var tmp = 0;
  var tmp_0 = new Int32Array(capacity);
  while (tmp < capacity) {
    var tmp_1 = tmp;
    var result = 0;
    var inductionVariable = 0;
    var last = masks.length;
    while (inductionVariable < last) {
      var mask = masks[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (tmp_1 < mask.length) {
        result = result | mask[tmp_1];
      }
    }
    tmp_0[tmp_1] = result;
    tmp = tmp + 1 | 0;
  }
  return tmp_0;
}
function isBitSet(_this__u8e3s4, possibleActiveBit) {
  var numberIndex = possibleActiveBit >> 5;
  if (numberIndex > _this__u8e3s4.length)
    return false;
  var positionInNumber = possibleActiveBit & 31;
  var numberWithSettledBit = 1 << positionInNumber;
  return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
}
function FunctionAdapter() {
}
function charArrayOf(arr) {
  var tmp0 = 'CharArray';
  // Inline function 'withType' call
  var array = new Uint16Array(arr);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function get_buf() {
  _init_properties_bitUtils_kt__nfcg4k();
  return buf;
}
var buf;
function get_bufFloat64() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufFloat64;
}
var bufFloat64;
var bufFloat32;
function get_bufInt32() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufInt32;
}
var bufInt32;
function get_lowIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return lowIndex;
}
var lowIndex;
function get_highIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return highIndex;
}
var highIndex;
function getNumberHashCode(obj) {
  _init_properties_bitUtils_kt__nfcg4k();
  // Inline function 'kotlin.js.jsBitwiseOr' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  if ((obj | 0) === obj) {
    return numberToInt(obj);
  }
  get_bufFloat64()[0] = obj;
  return imul_0(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
}
var properties_initialized_bitUtils_kt_i2bo3e;
function _init_properties_bitUtils_kt__nfcg4k() {
  if (!properties_initialized_bitUtils_kt_i2bo3e) {
    properties_initialized_bitUtils_kt_i2bo3e = true;
    buf = new ArrayBuffer(8);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat64 = new Float64Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat32 = new Float32Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufInt32 = new Int32Array(get_buf());
    // Inline function 'kotlin.run' call
    get_bufFloat64()[0] = -1.0;
    lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
    highIndex = 1 - get_lowIndex() | 0;
  }
}
function get_ZERO() {
  _init_properties_boxedLong_kt__v24qrw();
  return ZERO;
}
var ZERO;
function get_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return ONE;
}
var ONE;
function get_NEG_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return NEG_ONE;
}
var NEG_ONE;
function get_MAX_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MAX_VALUE;
}
var MAX_VALUE;
function get_MIN_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MIN_VALUE;
}
var MIN_VALUE;
function get_TWO_PWR_24_() {
  _init_properties_boxedLong_kt__v24qrw();
  return TWO_PWR_24_;
}
var TWO_PWR_24_;
function compare(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (equalsLong(_this__u8e3s4, other)) {
    return 0;
  }
  var thisNeg = isNegative(_this__u8e3s4);
  var otherNeg = isNegative(other);
  return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
}
function add(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  var a48 = _this__u8e3s4.e2_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.e2_1 & 65535;
  var a16 = _this__u8e3s4.d2_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.d2_1 & 65535;
  var b48 = other.e2_1 >>> 16 | 0;
  var b32 = other.e2_1 & 65535;
  var b16 = other.d2_1 >>> 16 | 0;
  var b00 = other.d2_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + (a00 + b00 | 0) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + (a16 + b16 | 0) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + (a32 + b32 | 0) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (a48 + b48 | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function subtract(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(_this__u8e3s4, negate(other));
}
function multiply(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  } else if (isZero(other)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = multiply(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(multiply(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(multiply(_this__u8e3s4, negate(other)));
  }
  if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
    return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
  }
  var a48 = _this__u8e3s4.e2_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.e2_1 & 65535;
  var a16 = _this__u8e3s4.d2_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.d2_1 & 65535;
  var b48 = other.e2_1 >>> 16 | 0;
  var b32 = other.e2_1 & 65535;
  var b16 = other.d2_1 >>> 16 | 0;
  var b00 = other.d2_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + imul_0(a00, b00) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + imul_0(a16, b00) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c16 = c16 + imul_0(a00, b16) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + imul_0(a32, b00) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a16, b16) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a00, b32) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (((imul_0(a48, b00) + imul_0(a32, b16) | 0) + imul_0(a16, b32) | 0) + imul_0(a00, b48) | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function divide(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(other)) {
    throw Exception_init_$Create$_0('division by zero');
  } else if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
      return get_MIN_VALUE();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ONE();
    } else {
      var halfThis = shiftRight(_this__u8e3s4, 1);
      var approx = shiftLeft(divide(halfThis, other), 1);
      if (equalsLong(approx, get_ZERO())) {
        return isNegative(other) ? get_ONE() : get_NEG_ONE();
      } else {
        var rem = subtract(_this__u8e3s4, multiply(other, approx));
        return add(approx, divide(rem, other));
      }
    }
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = divide(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(divide(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(divide(_this__u8e3s4, negate(other)));
  }
  var res = get_ZERO();
  var rem_0 = _this__u8e3s4;
  while (greaterThanOrEqual(rem_0, other)) {
    var approxDouble = toNumber(rem_0) / toNumber(other);
    var approx2 = Math.max(1.0, Math.floor(approxDouble));
    var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
    var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
    var approxRes = fromNumber(approx2);
    var approxRem = multiply(approxRes, other);
    while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
      approx2 = approx2 - delta;
      approxRes = fromNumber(approx2);
      approxRem = multiply(approxRes, other);
    }
    if (isZero(approxRes)) {
      approxRes = get_ONE();
    }
    res = add(res, approxRes);
    rem_0 = subtract(rem_0, approxRem);
  }
  return res;
}
function shiftLeft(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.d2_1 << numBits_0, _this__u8e3s4.e2_1 << numBits_0 | (_this__u8e3s4.d2_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.d2_1 << (numBits_0 - 32 | 0));
    }
  }
}
function shiftRight(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.d2_1 >>> numBits_0 | 0 | _this__u8e3s4.e2_1 << (32 - numBits_0 | 0), _this__u8e3s4.e2_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.e2_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.e2_1 >= 0 ? 0 : -1);
    }
  }
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.d2_1, ~_this__u8e3s4.e2_1);
}
function convertToInt(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.d2_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.e2_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
}
function toStringImpl(_this__u8e3s4, radix) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return '0';
  }
  if (isNegative(_this__u8e3s4)) {
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      var radixLong = fromInt(radix);
      var div = divide(_this__u8e3s4, radixLong);
      var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
      var tmp = toStringImpl(div, radix);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      return tmp + rem.toString(radix);
    } else {
      return '-' + toStringImpl(negate(_this__u8e3s4), radix);
    }
  }
  var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
  var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
  var rem_0 = _this__u8e3s4;
  var result = '';
  while (true) {
    var remDiv = divide(rem_0, radixToPower);
    var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var digits = intval.toString(radix);
    rem_0 = remDiv;
    if (isZero(rem_0)) {
      return digits + result;
    } else {
      while (digits.length < digitsPerTime) {
        digits = '0' + digits;
      }
      result = digits + result;
    }
  }
}
function equalsLong(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.e2_1 === other.e2_1 && _this__u8e3s4.d2_1 === other.d2_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.d2_1 ^ l.e2_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.e2_1 < 0;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.e2_1 === 0 && _this__u8e3s4.d2_1 === 0;
}
function isOdd(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return (_this__u8e3s4.d2_1 & 1) === 1;
}
function negate(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(invert(_this__u8e3s4), new Long(1, 0));
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) < 0;
}
function fromNumber(value) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isNaN_0(value)) {
    return get_ZERO();
  } else if (value <= -9.223372036854776E18) {
    return get_MIN_VALUE();
  } else if (value + 1 >= 9.223372036854776E18) {
    return get_MAX_VALUE();
  } else if (value < 0) {
    return negate(fromNumber(-value));
  } else {
    var twoPwr32 = 4.294967296E9;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp = value % twoPwr32 | 0;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp$ret$1 = value / twoPwr32 | 0;
    return new Long(tmp, tmp$ret$1);
  }
}
function greaterThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) > 0;
}
function greaterThanOrEqual(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) >= 0;
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.d2_1 >= 0 ? _this__u8e3s4.d2_1 : 4.294967296E9 + _this__u8e3s4.d2_1;
}
function numberToLong(a) {
  _init_properties_boxedLong_kt__v24qrw();
  var tmp;
  if (a instanceof Long) {
    tmp = a;
  } else {
    tmp = fromNumber(a);
  }
  return tmp;
}
var properties_initialized_boxedLong_kt_lfwt2;
function _init_properties_boxedLong_kt__v24qrw() {
  if (!properties_initialized_boxedLong_kt_lfwt2) {
    properties_initialized_boxedLong_kt_lfwt2 = true;
    ZERO = fromInt(0);
    ONE = fromInt(1);
    NEG_ONE = fromInt(-1);
    MAX_VALUE = new Long(-1, 2147483647);
    MIN_VALUE = new Long(0, -2147483648);
    TWO_PWR_24_ = fromInt(16777216);
  }
}
function charSequenceGet(a, index) {
  var tmp;
  if (isString(a)) {
    tmp = charCodeAt(a, index);
  } else {
    tmp = a.b(index);
  }
  return tmp;
}
function isString(a) {
  return typeof a === 'string';
}
function charCodeAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.charCodeAt(index);
}
function charSequenceLength(a) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = a.length;
  } else {
    tmp = a.a();
  }
  return tmp;
}
function charSequenceSubSequence(a, startIndex, endIndex) {
  var tmp;
  if (isString(a)) {
    tmp = substring(a, startIndex, endIndex);
  } else {
    tmp = a.c(startIndex, endIndex);
  }
  return tmp;
}
function arrayToString(array) {
  return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
}
function arrayToString$lambda(it) {
  return toString_1(it);
}
function compareTo(a, b) {
  var tmp;
  switch (typeof a) {
    case 'number':
      var tmp_0;
      if (typeof b === 'number') {
        tmp_0 = doubleCompareTo(a, b);
      } else {
        if (b instanceof Long) {
          tmp_0 = doubleCompareTo(a, toNumber(b));
        } else {
          tmp_0 = primitiveCompareTo(a, b);
        }
      }

      tmp = tmp_0;
      break;
    case 'string':
    case 'boolean':
    case 'bigint':
      tmp = primitiveCompareTo(a, b);
      break;
    default:
      tmp = compareToDoNotIntrinsicify(a, b);
      break;
  }
  return tmp;
}
function doubleCompareTo(a, b) {
  var tmp;
  if (a < b) {
    tmp = -1;
  } else if (a > b) {
    tmp = 1;
  } else if (a === b) {
    var tmp_0;
    if (a !== 0) {
      tmp_0 = 0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      var ia = 1 / a;
      var tmp_1;
      // Inline function 'kotlin.js.asDynamic' call
      if (ia === 1 / b) {
        tmp_1 = 0;
      } else {
        if (ia < 0) {
          tmp_1 = -1;
        } else {
          tmp_1 = 1;
        }
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else if (a !== a) {
    tmp = b !== b ? 0 : 1;
  } else {
    tmp = -1;
  }
  return tmp;
}
function primitiveCompareTo(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareToDoNotIntrinsicify(a, b) {
  return a.d(b);
}
function identityHashCode(obj) {
  return getObjectHashCode(obj);
}
function getObjectHashCode(obj) {
  // Inline function 'kotlin.js.jsIn' call
  if (!('kotlinHashCodeValue$' in obj)) {
    var hash = calculateRandomHash();
    var descriptor = new Object();
    descriptor.value = hash;
    descriptor.enumerable = false;
    Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return obj['kotlinHashCodeValue$'];
}
function calculateRandomHash() {
  // Inline function 'kotlin.js.jsBitwiseOr' call
  return Math.random() * 4.294967296E9 | 0;
}
function objectCreate(proto) {
  proto = proto === VOID ? null : proto;
  return Object.create(proto);
}
function defineProp(obj, name, getter, setter, enumerable) {
  return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
}
function toString_1(o) {
  var tmp;
  if (o == null) {
    tmp = 'null';
  } else if (isArrayish(o)) {
    tmp = '[...]';
  } else if (!(typeof o.toString === 'function')) {
    tmp = anyToString(o);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = o.toString();
  }
  return tmp;
}
function anyToString(o) {
  return Object.prototype.toString.call(o);
}
function hashCode_0(obj) {
  if (obj == null)
    return 0;
  var typeOf = typeof obj;
  var tmp;
  switch (typeOf) {
    case 'object':
      tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
      break;
    case 'function':
      tmp = getObjectHashCode(obj);
      break;
    case 'number':
      tmp = getNumberHashCode(obj);
      break;
    case 'boolean':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBooleanHashCode(obj);
      break;
    case 'string':
      tmp = getStringHashCode(String(obj));
      break;
    case 'bigint':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBigIntHashCode(obj);
      break;
    case 'symbol':
      tmp = getSymbolHashCode(obj);
      break;
    default:
      tmp = function () {
        throw new Error('Unexpected typeof `' + typeOf + '`');
      }();
      break;
  }
  return tmp;
}
function getBooleanHashCode(value) {
  return value ? 1231 : 1237;
}
function getStringHashCode(str) {
  var hash = 0;
  var length = str.length;
  var inductionVariable = 0;
  var last = length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      var code = str.charCodeAt(i);
      hash = imul_0(hash, 31) + code | 0;
    }
     while (!(i === last));
  return hash;
}
function getBigIntHashCode(value) {
  var shiftNumber = BigInt(32);
  var mask = BigInt(4.294967295E9);
  var bigNumber = abs(value);
  var hashCode = 0;
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (value < 0) {
    tmp = -1;
  } else {
    tmp = 1;
  }
  var signum = tmp;
  $l$loop: while (true) {
    // Inline function 'kotlin.js.internal.isZero' call
    if (!!(bigNumber == 0)) {
      break $l$loop;
    }
    // Inline function 'kotlin.js.internal.and' call
    // Inline function 'kotlin.js.jsBitwiseAnd' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.internal.toNumber' call
    var self_0 = bigNumber & mask;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var chunk = Number(self_0);
    hashCode = imul_0(31, hashCode) + chunk | 0;
    // Inline function 'kotlin.js.internal.shr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bigNumber = bigNumber >> shiftNumber;
  }
  return imul_0(hashCode, signum);
}
function getSymbolHashCode(value) {
  var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
  var cachedHashCode = hashCodeMap.get(value);
  if (cachedHashCode !== VOID)
    return cachedHashCode;
  var hash = calculateRandomHash();
  hashCodeMap.set(value, hash);
  return hash;
}
function symbolIsSharable(symbol) {
  return Symbol.keyFor(symbol) != VOID;
}
function getSymbolMap() {
  if (symbolMap === VOID) {
    symbolMap = new Map();
  }
  return symbolMap;
}
function getSymbolWeakMap() {
  if (symbolWeakMap === VOID) {
    symbolWeakMap = new WeakMap();
  }
  return symbolWeakMap;
}
var symbolMap;
var symbolWeakMap;
function equals(obj1, obj2) {
  if (obj1 == null) {
    return obj2 == null;
  }
  if (obj2 == null) {
    return false;
  }
  if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
    return obj1.equals(obj2);
  }
  if (obj1 !== obj1) {
    return obj2 !== obj2;
  }
  if (typeof obj1 === 'number' && typeof obj2 === 'number') {
    var tmp;
    if (obj1 === obj2) {
      var tmp_0;
      if (obj1 !== 0) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp_1 = 1 / obj1;
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = tmp_1 === 1 / obj2;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  return obj1 === obj2;
}
function boxIntrinsic(x) {
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function unboxIntrinsic(x) {
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function captureStack(instance, constructorFunction) {
  if (Error.captureStackTrace != null) {
    Error.captureStackTrace(instance, constructorFunction);
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    instance.stack = (new Error()).stack;
  }
}
function protoOf(constructor) {
  return constructor.prototype;
}
function defineMessage(message, cause) {
  var tmp;
  if (isUndefined(message)) {
    var tmp_0;
    if (isUndefined(cause)) {
      tmp_0 = message;
    } else {
      var tmp1_elvis_lhs = cause == null ? null : cause.toString();
      tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
    }
    tmp = tmp_0;
  } else {
    tmp = message == null ? VOID : message;
  }
  return tmp;
}
function isUndefined(value) {
  return value === VOID;
}
function extendThrowable(this_, message, cause) {
  defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
  defineFieldOnInstance(this_, 'cause', cause);
  defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
}
function defineFieldOnInstance(this_, name, value) {
  Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
}
function ensureNotNull(v) {
  var tmp;
  if (v == null) {
    THROW_NPE();
  } else {
    tmp = v;
  }
  return tmp;
}
function THROW_NPE() {
  throw NullPointerException_init_$Create$();
}
function noWhenBranchMatchedException() {
  throw NoWhenBranchMatchedException_init_$Create$();
}
function THROW_CCE() {
  throw ClassCastException_init_$Create$();
}
function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
  var undef = VOID;
  var iid = kind === 'interface' ? generateInterfaceId() : VOID;
  return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
}
function generateInterfaceId() {
  if (globalInterfaceId === VOID) {
    globalInterfaceId = 0;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  globalInterfaceId = globalInterfaceId + 1 | 0;
  // Inline function 'kotlin.js.unsafeCast' call
  return globalInterfaceId;
}
var globalInterfaceId;
function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'class';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  if (!(parent == null)) {
    ctor.prototype = Object.create(parent.prototype);
    ctor.prototype.constructor = ctor;
  }
  var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
  ctor.$metadata$ = metadata;
  if (!(interfaces == null)) {
    var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
    receiver.$imask$ = implement(interfaces);
  }
}
function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'object';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'interface';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
  initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function numberToInt(a) {
  var tmp;
  if (a instanceof Long) {
    tmp = convertToInt(a);
  } else {
    tmp = doubleToInt(a);
  }
  return tmp;
}
function doubleToInt(a) {
  var tmp;
  if (a > 2147483647) {
    tmp = 2147483647;
  } else if (a < -2147483648) {
    tmp = -2147483648;
  } else {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    tmp = a | 0;
  }
  return tmp;
}
function numberRangeToNumber(start, endInclusive) {
  return new IntRange(start, endInclusive);
}
function get_propertyRefClassMetadataCache() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return propertyRefClassMetadataCache;
}
var propertyRefClassMetadataCache;
function metadataObject() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
}
function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
  linkageError = linkageError === VOID ? null : linkageError;
  _init_properties_reflectRuntime_kt__5r4uu3();
  getter.get = getter;
  getter.set = setter;
  if (!(linkageError == null)) {
    throwLinkageErrorInCallableName(getter, linkageError);
  } else {
    getter.callableName = name;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), getInterfaceMaskFor(getter, superType));
}
function throwLinkageErrorInCallableName(function_0, linkageError) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  defineProp(function_0, 'callableName', throwLinkageErrorInCallableName$lambda(linkageError), VOID, true);
}
function getPropertyRefClass(obj, metadata, imask) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  obj.$metadata$ = metadata;
  obj.constructor = obj;
  obj.$imask$ = imask;
  return obj;
}
function getKPropMetadata(paramCount, setter) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
}
function getInterfaceMaskFor(obj, superType) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  var tmp0_elvis_lhs = obj.$imask$;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = [superType];
    tmp = implement(tmp$ret$2);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function throwLinkageErrorInCallableName$lambda($linkageError) {
  return function () {
    throwIrLinkageError($linkageError);
  };
}
var properties_initialized_reflectRuntime_kt_inkhwd;
function _init_properties_reflectRuntime_kt__5r4uu3() {
  if (!properties_initialized_reflectRuntime_kt_inkhwd) {
    properties_initialized_reflectRuntime_kt_inkhwd = true;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
  }
}
function isArrayish(o) {
  return isJsArray(o) || isView(o);
}
function isJsArray(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Array.isArray(obj);
}
function isInterface(obj, iface) {
  return isInterfaceImpl(obj, iface.$metadata$.iid);
}
function isInterfaceImpl(obj, iface) {
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp0_elvis_lhs = obj.$imask$;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var mask = tmp;
  return isBitSet(mask, iface);
}
function isArray(obj) {
  var tmp;
  if (isJsArray(obj)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = !obj.$type$;
  } else {
    tmp = false;
  }
  return tmp;
}
function isNumber(a) {
  var tmp;
  if (typeof a === 'number') {
    tmp = true;
  } else {
    tmp = a instanceof Long;
  }
  return tmp;
}
function isComparable(value) {
  var type = typeof value;
  return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
}
function isCharSequence(value) {
  return typeof value === 'string' || isInterface(value, CharSequence);
}
function get_VOID() {
  _init_properties_void_kt__3zg9as();
  return VOID;
}
var VOID;
var properties_initialized_void_kt_e4ret2;
function _init_properties_void_kt__3zg9as() {
  if (!properties_initialized_void_kt_e4ret2) {
    properties_initialized_void_kt_e4ret2 = true;
    VOID = void 0;
  }
}
function asList(_this__u8e3s4) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return new ArrayList(_this__u8e3s4);
}
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function copyOf(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return fillFrom(_this__u8e3s4, new Int32Array(newSize));
}
function copyOf_0(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return arrayCopyResize(_this__u8e3s4, newSize, null);
}
function decodeVarLenBase64(base64, fromBase64, resultLength) {
  var result = new Int32Array(resultLength);
  var index = 0;
  var int = 0;
  var shift = 0;
  var inductionVariable = 0;
  var last = base64.length;
  while (inductionVariable < last) {
    var char = charCodeAt(base64, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    // Inline function 'kotlin.code' call
    var sixBit = fromBase64[Char__toInt_impl_vasixd(char)];
    int = int | (sixBit & 31) << shift;
    if (sixBit < 32) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = int;
      int = 0;
      shift = 0;
    } else {
      shift = shift + 5 | 0;
    }
  }
  return result;
}
function binarySearchRange(array, needle) {
  var bottom = 0;
  var top = array.length - 1 | 0;
  var middle = -1;
  var value = 0;
  while (bottom <= top) {
    middle = (bottom + top | 0) / 2 | 0;
    value = array[middle];
    if (needle > value)
      bottom = middle + 1 | 0;
    else if (needle === value)
      return middle;
    else
      top = middle - 1 | 0;
  }
  return middle - (needle < value ? 1 : 0) | 0;
}
function digitToIntImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Digit_getInstance().h2_1, ch);
  var diff = ch - Digit_getInstance().h2_1[index] | 0;
  return diff < 10 ? diff : -1;
}
function Digit() {
  Digit_instance = this;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.h2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
}
var Digit_instance;
function Digit_getInstance() {
  if (Digit_instance == null)
    new Digit();
  return Digit_instance;
}
function isLetterImpl(_this__u8e3s4) {
  return !(getLetterType(_this__u8e3s4) === 0);
}
function getLetterType(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Letter_getInstance().i2_1, ch);
  var rangeStart = Letter_getInstance().i2_1[index];
  var rangeEnd = (rangeStart + Letter_getInstance().j2_1[index] | 0) - 1 | 0;
  var code = Letter_getInstance().k2_1[index];
  if (ch > rangeEnd) {
    return 0;
  }
  var lastTwoBits = code & 3;
  if (lastTwoBits === 0) {
    var shift = 2;
    var threshold = rangeStart;
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        threshold = threshold + (code >> shift & 127) | 0;
        if (threshold > ch) {
          return 3;
        }
        shift = shift + 7 | 0;
        threshold = threshold + (code >> shift & 127) | 0;
        if (threshold > ch) {
          return 0;
        }
        shift = shift + 7 | 0;
      }
       while (inductionVariable <= 1);
    return 3;
  }
  if (code <= 7) {
    return lastTwoBits;
  }
  var distance = ch - rangeStart | 0;
  var shift_0 = code <= 31 ? distance % 2 | 0 : distance;
  return code >> imul_0(2, shift_0) & 3;
}
function Letter() {
  Letter_instance = this;
  var toBase64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var fromBase64 = new Int32Array(128);
  var inductionVariable = 0;
  var last = charSequenceLength(toBase64) - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_0 = charCodeAt(toBase64, i);
      fromBase64[Char__toInt_impl_vasixd(this_0)] = i;
    }
     while (inductionVariable <= last);
  var rangeStartDiff = 'hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD';
  var diff = decodeVarLenBase64(rangeStartDiff, fromBase64, 222);
  var start = new Int32Array(diff.length);
  var inductionVariable_0 = 0;
  var last_0 = diff.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (i_0 === 0) {
        start[i_0] = diff[i_0];
      } else {
        start[i_0] = start[i_0 - 1 | 0] + diff[i_0] | 0;
      }
    }
     while (inductionVariable_0 <= last_0);
  this.i2_1 = start;
  var rangeLength = 'aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL';
  this.j2_1 = decodeVarLenBase64(rangeLength, fromBase64, 222);
  var rangeCategory = 'GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB';
  this.k2_1 = decodeVarLenBase64(rangeCategory, fromBase64, 222);
}
var Letter_instance;
function Letter_getInstance() {
  if (Letter_instance == null)
    new Letter();
  return Letter_instance;
}
function isWhitespaceImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
}
function Comparator() {
}
function isNaN_0(_this__u8e3s4) {
  return !(_this__u8e3s4 === _this__u8e3s4);
}
function takeHighestOneBit(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4 === 0) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.countLeadingZeroBits' call
    tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
  }
  return tmp;
}
function Unit() {
}
protoOf(Unit).toString = function () {
  return 'kotlin.Unit';
};
var Unit_instance;
function Unit_getInstance() {
  return Unit_instance;
}
function collectionToArray(collection) {
  return collectionToArrayCommonImpl(collection);
}
function listOf(element) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$2 = [element];
  return new ArrayList(tmp$ret$2);
}
function mapCapacity(expectedSize) {
  return expectedSize;
}
function setOf(element) {
  return hashSetOf([element]);
}
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function sortWith_0(_this__u8e3s4, comparator) {
  collectionsSort(_this__u8e3s4, comparator);
}
function copyToArray(collection) {
  var tmp;
  // Inline function 'kotlin.js.asDynamic' call
  if (collection.toArray !== undefined) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = collection.toArray();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = collectionToArray(collection);
  }
  return tmp;
}
function collectionsSort(list, comparator) {
  if (list.l() <= 1)
    return Unit_instance;
  var array = copyToArray(list);
  sortArrayWith(array, comparator);
  var inductionVariable = 0;
  var last = array.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.l2(i, array[i]);
    }
     while (inductionVariable < last);
}
function AbstractMutableCollection$removeAll$lambda($elements) {
  return function (it) {
    return $elements.s(it);
  };
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).r = function (elements) {
  this.m2();
  var modified = false;
  var _iterator__ex2g4s = elements.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (this.g(element))
      modified = true;
  }
  return modified;
};
protoOf(AbstractMutableCollection).a1 = function (elements) {
  this.m2();
  var tmp = isInterface(this, MutableIterable) ? this : THROW_CCE();
  return removeAll(tmp, AbstractMutableCollection$removeAll$lambda(elements));
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).m2 = function () {
};
function IteratorImpl($outer) {
  this.p2_1 = $outer;
  this.n2_1 = 0;
  this.o2_1 = -1;
}
protoOf(IteratorImpl).j = function () {
  return this.n2_1 < this.p2_1.l();
};
protoOf(IteratorImpl).k = function () {
  if (!this.j())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.n2_1;
  this.n2_1 = _unary__edvuaz + 1 | 0;
  tmp.o2_1 = _unary__edvuaz;
  return this.p2_1.p(this.o2_1);
};
protoOf(IteratorImpl).q2 = function () {
  // Inline function 'kotlin.check' call
  if (!!(this.o2_1 === -1)) {
    var message = 'Call next() or previous() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.p2_1.s2(this.o2_1);
  this.n2_1 = this.o2_1;
  this.o2_1 = -1;
};
function ListIteratorImpl($outer, index) {
  this.w2_1 = $outer;
  IteratorImpl.call(this, $outer);
  Companion_instance_5.y2(index, this.w2_1.l());
  this.n2_1 = index;
}
protoOf(ListIteratorImpl).z2 = function () {
  return this.n2_1 > 0;
};
protoOf(ListIteratorImpl).a3 = function () {
  if (!this.z2())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  this.n2_1 = this.n2_1 - 1 | 0;
  tmp.o2_1 = this.n2_1;
  return this.w2_1.p(this.o2_1);
};
function SubList(list, fromIndex, toIndex) {
  AbstractMutableList.call(this);
  this.c3_1 = list;
  this.d3_1 = fromIndex;
  this.e3_1 = 0;
  Companion_instance_5.f3(this.d3_1, toIndex, this.c3_1.l());
  this.e3_1 = toIndex - this.d3_1 | 0;
}
protoOf(SubList).g3 = function (index, element) {
  Companion_instance_5.y2(index, this.e3_1);
  this.c3_1.g3(this.d3_1 + index | 0, element);
  this.e3_1 = this.e3_1 + 1 | 0;
};
protoOf(SubList).p = function (index) {
  Companion_instance_5.h3(index, this.e3_1);
  return this.c3_1.p(this.d3_1 + index | 0);
};
protoOf(SubList).s2 = function (index) {
  Companion_instance_5.h3(index, this.e3_1);
  var result = this.c3_1.s2(this.d3_1 + index | 0);
  this.e3_1 = this.e3_1 - 1 | 0;
  return result;
};
protoOf(SubList).l2 = function (index, element) {
  Companion_instance_5.h3(index, this.e3_1);
  return this.c3_1.l2(this.d3_1 + index | 0, element);
};
protoOf(SubList).l = function () {
  return this.e3_1;
};
protoOf(SubList).m2 = function () {
  return this.c3_1.m2();
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.r2_1 = 0;
}
protoOf(AbstractMutableList).g = function (element) {
  this.m2();
  this.g3(this.l(), element);
  return true;
};
protoOf(AbstractMutableList).i = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).s = function (element) {
  return this.u(element) >= 0;
};
protoOf(AbstractMutableList).u = function (element) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (equals(item, element)) {
        tmp$ret$1 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$1 = -1;
  }
  return tmp$ret$1;
};
protoOf(AbstractMutableList).t = function (index) {
  return new ListIteratorImpl(this, index);
};
protoOf(AbstractMutableList).n1 = function (fromIndex, toIndex) {
  return new SubList(this, fromIndex, toIndex);
};
protoOf(AbstractMutableList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_5.i3(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_5.j3(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.m3_1 = null;
  this.n3_1 = null;
}
protoOf(AbstractMutableMap).o3 = function () {
  return new HashMapValuesDefault(this);
};
protoOf(AbstractMutableMap).u1 = function () {
  var tmp0_elvis_lhs = this.n3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.o3();
    this.n3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).m2 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_7.t3(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_7.u3(this);
};
function arrayOfUninitializedElements(capacity) {
  // Inline function 'kotlin.require' call
  if (!(capacity >= 0)) {
    var message = 'capacity must be non-negative.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(capacity);
}
function resetRange(_this__u8e3s4, fromIndex, toIndex) {
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(null, fromIndex, toIndex);
}
function copyOfUninitializedElements(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return copyOf_0(_this__u8e3s4, newSize);
}
function resetAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4[index] = null;
}
function Companion_2() {
  Companion_instance_2 = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$_0(0);
  this_0.o_1 = true;
  tmp.v3_1 = this_0;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  if (Companion_instance_2 == null)
    new Companion_2();
  return Companion_instance_2;
}
function ArrayList_init_$Init$($this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$() {
  return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_0(initialCapacity, $this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  // Inline function 'kotlin.require' call
  if (!(initialCapacity >= 0)) {
    var message = 'Negative initial capacity: ' + initialCapacity;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function ArrayList_init_$Create$_0(initialCapacity) {
  return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_1(elements, $this) {
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$0 = copyToArray(elements);
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$_1(elements) {
  return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
}
function increaseLength($this, amount) {
  var previous = $this.l();
  // Inline function 'kotlin.js.asDynamic' call
  $this.n_1.length = $this.l() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_5.h3(index, $this.l());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_5.y2(index, $this.l());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_2();
  AbstractMutableList.call(this);
  this.n_1 = array;
  this.o_1 = false;
}
protoOf(ArrayList).l = function () {
  return this.n_1.length;
};
protoOf(ArrayList).p = function (index) {
  var tmp = this.n_1[rangeCheck(this, index)];
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayList).l2 = function (index, element) {
  this.m2();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.n_1[index];
  this.n_1[index] = element;
  var tmp = this_0;
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayList).g = function (element) {
  this.m2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.push(element);
  this.r2_1 = this.r2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).g3 = function (index, element) {
  this.m2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.splice(insertionRangeCheck(this, index), 0, element);
  this.r2_1 = this.r2_1 + 1 | 0;
};
protoOf(ArrayList).r = function (elements) {
  this.m2();
  if (elements.q())
    return false;
  var offset = increaseLength(this, elements.l());
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = elements.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var index_0 = checkIndexOverflow(_unary__edvuaz);
    this.n_1[offset + index_0 | 0] = item;
  }
  this.r2_1 = this.r2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).s2 = function (index) {
  this.m2();
  rangeCheck(this, index);
  this.r2_1 = this.r2_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_0(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).u = function (element) {
  return indexOf(this.n_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.n_1);
};
protoOf(ArrayList).w3 = function () {
  return [].slice.call(this.n_1);
};
protoOf(ArrayList).toArray = function () {
  return this.w3();
};
protoOf(ArrayList).m2 = function () {
  if (this.o_1)
    throw UnsupportedOperationException_init_$Create$();
};
var _stableSortingIsSupported;
function sortArrayWith(array, comparator) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArrayWith$lambda(comparator);
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), comparator);
  }
}
function getStableSortingIsSupported() {
  var tmp0_safe_receiver = _stableSortingIsSupported;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  _stableSortingIsSupported = false;
  // Inline function 'kotlin.js.unsafeCast' call
  var array = [];
  var inductionVariable = 0;
  if (inductionVariable < 600)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      array.push(index);
    }
     while (inductionVariable < 600);
  var comparison = getStableSortingIsSupported$lambda;
  // Inline function 'kotlin.js.asDynamic' call
  array.sort(comparison);
  var inductionVariable_0 = 1;
  var last = array.length;
  if (inductionVariable_0 < last)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var a = array[index_0 - 1 | 0];
      var b = array[index_0];
      if ((a & 3) === (b & 3) && a >= b)
        return false;
    }
     while (inductionVariable_0 < last);
  _stableSortingIsSupported = true;
  return true;
}
function mergeSort(array, start, endInclusive, comparator) {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = array.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var buffer = Array(size);
  var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
  if (!(result === array)) {
    var inductionVariable = start;
    if (inductionVariable <= endInclusive)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = result[i];
      }
       while (!(i === endInclusive));
  }
}
function mergeSort_0(array, buffer, start, end, comparator) {
  if (start === end) {
    return array;
  }
  var median = (start + end | 0) / 2 | 0;
  var left = mergeSort_0(array, buffer, start, median, comparator);
  var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
  var target = left === buffer ? array : buffer;
  var leftIndex = start;
  var rightIndex = median + 1 | 0;
  var inductionVariable = start;
  if (inductionVariable <= end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (leftIndex <= median && rightIndex <= end) {
        var leftValue = left[leftIndex];
        var rightValue = right[rightIndex];
        if (comparator.compare(leftValue, rightValue) <= 0) {
          target[i] = leftValue;
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = rightValue;
          rightIndex = rightIndex + 1 | 0;
        }
      } else if (leftIndex <= median) {
        target[i] = left[leftIndex];
        leftIndex = leftIndex + 1 | 0;
      } else {
        target[i] = right[rightIndex];
        rightIndex = rightIndex + 1 | 0;
      }
    }
     while (!(i === end));
  return target;
}
function sortArrayWith$lambda($comparator) {
  return function (a, b) {
    return $comparator.compare(a, b);
  };
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.b4_1 = internalMap;
  return $this;
}
function HashMap_init_$Init$_0($this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashMap_init_$Create$() {
  return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
protoOf(HashMap).r1 = function (key) {
  return this.b4_1.d4(key);
};
protoOf(HashMap).s1 = function (value) {
  return this.b4_1.s1(value);
};
protoOf(HashMap).o3 = function () {
  return new HashMapValues(this.b4_1);
};
protoOf(HashMap).v1 = function () {
  var tmp0_elvis_lhs = this.c4_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.b4_1);
    this.c4_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).t1 = function (key) {
  return this.b4_1.t1(key);
};
protoOf(HashMap).p3 = function (key, value) {
  return this.b4_1.p3(key, value);
};
protoOf(HashMap).l = function () {
  return this.b4_1.l();
};
function HashMap() {
  this.c4_1 = null;
}
function HashMapValues(backing) {
  AbstractMutableCollection.call(this);
  this.e4_1 = backing;
}
protoOf(HashMapValues).l = function () {
  return this.e4_1.l();
};
protoOf(HashMapValues).q = function () {
  return this.e4_1.l() === 0;
};
protoOf(HashMapValues).f4 = function (element) {
  return this.e4_1.s1(element);
};
protoOf(HashMapValues).s = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.f4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapValues).g4 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).g = function (element) {
  return this.g4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapValues).h4 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).r = function (elements) {
  return this.h4(elements);
};
protoOf(HashMapValues).i = function () {
  return this.e4_1.i4();
};
protoOf(HashMapValues).m2 = function () {
  return this.e4_1.j4();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).i = function () {
  return this.l4_1.m4();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.l4_1 = backing;
}
protoOf(HashMapEntrySetBase).l = function () {
  return this.l4_1.l();
};
protoOf(HashMapEntrySetBase).q = function () {
  return this.l4_1.l() === 0;
};
protoOf(HashMapEntrySetBase).n4 = function (element) {
  return this.l4_1.p4(element);
};
protoOf(HashMapEntrySetBase).s = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.n4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).o4 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).g = function (element) {
  return this.o4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).r = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).o1 = function (elements) {
  return this.l4_1.q4(elements);
};
protoOf(HashMapEntrySetBase).m2 = function () {
  return this.l4_1.j4();
};
function HashMapValuesDefault$iterator$1($entryIterator) {
  this.r4_1 = $entryIterator;
}
protoOf(HashMapValuesDefault$iterator$1).j = function () {
  return this.r4_1.j();
};
protoOf(HashMapValuesDefault$iterator$1).k = function () {
  return this.r4_1.k().q1();
};
protoOf(HashMapValuesDefault$iterator$1).q2 = function () {
  return this.r4_1.q2();
};
function HashMapValuesDefault(backingMap) {
  AbstractMutableCollection.call(this);
  this.s4_1 = backingMap;
}
protoOf(HashMapValuesDefault).g4 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
};
protoOf(HashMapValuesDefault).g = function (element) {
  return this.g4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapValuesDefault).f4 = function (element) {
  return this.s4_1.s1(element);
};
protoOf(HashMapValuesDefault).s = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.f4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapValuesDefault).i = function () {
  var entryIterator = this.s4_1.v1().i();
  return new HashMapValuesDefault$iterator$1(entryIterator);
};
protoOf(HashMapValuesDefault).l = function () {
  return this.s4_1.l();
};
protoOf(HashMapValuesDefault).m2 = function () {
  return this.s4_1.m2();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.t4_1 = map;
  return $this;
}
function HashSet_init_$Init$_0($this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashSet_init_$Create$() {
  return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
}
function HashSet_init_$Init$_1(elements, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.l()), $this);
  var _iterator__ex2g4s = elements.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    $this.t4_1.p3(element, true);
  }
  return $this;
}
function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
  return $this;
}
function HashSet_init_$Init$_3(initialCapacity, $this) {
  HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
  return $this;
}
function HashSet_init_$Create$_0(initialCapacity) {
  return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).g = function (element) {
  return this.t4_1.p3(element, true) == null;
};
protoOf(HashSet).s = function (element) {
  return this.t4_1.d4(element);
};
protoOf(HashSet).q = function () {
  return this.t4_1.l() === 0;
};
protoOf(HashSet).i = function () {
  return this.t4_1.u4();
};
protoOf(HashSet).l = function () {
  return this.t4_1.l();
};
function HashSet() {
}
function computeHashSize($this, capacity) {
  return takeHighestOneBit(imul_0(coerceAtLeast(capacity, 1), 3));
}
function computeShift($this, hashSize) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return clz32(hashSize) + 1 | 0;
}
function checkForComodification($this) {
  if (!($this.f5_1.c5_1 === $this.h5_1))
    throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
}
function InternalHashMap_init_$Init$($this) {
  InternalHashMap_init_$Init$_0(8, $this);
  return $this;
}
function InternalHashMap_init_$Create$() {
  return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
  InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
  return $this;
}
function InternalHashMap_init_$Create$_0(initialCapacity) {
  return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  if (!(loadFactor > 0)) {
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_1(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.v4_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.y4_1.length;
}
function registerModification($this) {
  $this.c5_1 = $this.c5_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.a5_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.a5_1 | 0;
  var gaps = $this.a5_1 - $this.l() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_5.i5(_get_capacity__a9k9f3($this), minCapacity);
    $this.v4_1 = copyOfUninitializedElements($this.v4_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.w4_1;
    tmp.w4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.x4_1 = copyOf($this.x4_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_3, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.w4_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.w4_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.b5_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.w4_1;
  while (i < $this.a5_1) {
    var hash = $this.x4_1[i];
    if (hash >= 0) {
      $this.v4_1[j] = $this.v4_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.x4_1[j] = hash;
        $this.y4_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.v4_1, j, $this.a5_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.a5_1);
  }
  $this.a5_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.a5_1 > $this.d5_1) {
    compact($this, false);
  }
  $this.y4_1 = new Int32Array(newHashSize);
  $this.b5_1 = computeShift(Companion_instance_3, newHashSize);
  var i = 0;
  while (i < $this.a5_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.v4_1[i]);
  var probesLeft = $this.z4_1;
  while (true) {
    var index = $this.y4_1[hash_0];
    if (index === 0) {
      $this.y4_1[hash_0] = i + 1 | 0;
      $this.x4_1[i] = hash_0;
      return true;
    }
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return false;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findKey($this, key) {
  var hash_0 = hash($this, key);
  var probesLeft = $this.z4_1;
  while (true) {
    var index = $this.y4_1[hash_0];
    if (index === 0)
      return -1;
    if (index > 0 && equals($this.v4_1[index - 1 | 0], key))
      return index - 1 | 0;
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return -1;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findValue($this, value) {
  var i = $this.a5_1;
  $l$loop: while (true) {
    i = i - 1 | 0;
    if (!(i >= 0)) {
      break $l$loop;
    }
    if ($this.x4_1[i] >= 0 && equals(ensureNotNull($this.w4_1)[i], value))
      return i;
  }
  return -1;
}
function addKey($this, key) {
  $this.j4();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost_0(imul_0($this.z4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.y4_1[hash_0];
      if (index <= 0) {
        if ($this.a5_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.a5_1;
        $this.a5_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.v4_1[putIndex] = key;
        $this.x4_1[putIndex] = hash_0;
        $this.y4_1[hash_0] = putIndex + 1 | 0;
        $this.d5_1 = $this.d5_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.z4_1)
          $this.z4_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.v4_1[index - 1 | 0], key)) {
        return -index | 0;
      }
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > tentativeMaxProbeDistance) {
        rehash($this, imul_0(_get_hashSize__tftcho($this), 2));
        continue retry;
      }
      var _unary__edvuaz_0 = hash_0;
      hash_0 = _unary__edvuaz_0 - 1 | 0;
      if (_unary__edvuaz_0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
}
function removeEntryAt($this, index) {
  resetAt($this.v4_1, index);
  var tmp0_safe_receiver = $this.w4_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetAt(tmp0_safe_receiver, index);
  }
  removeHashAt($this, $this.x4_1[index]);
  $this.x4_1[index] = -1;
  $this.d5_1 = $this.d5_1 - 1 | 0;
  registerModification($this);
}
function removeHashAt($this, removedHash) {
  var hash_0 = removedHash;
  var hole = removedHash;
  var probeDistance = 0;
  var patchAttemptsLeft = coerceAtMost_0(imul_0($this.z4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
  while (true) {
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    probeDistance = probeDistance + 1 | 0;
    if (probeDistance > $this.z4_1) {
      $this.y4_1[hole] = 0;
      return Unit_instance;
    }
    var index = $this.y4_1[hash_0];
    if (index === 0) {
      $this.y4_1[hole] = 0;
      return Unit_instance;
    }
    if (index < 0) {
      $this.y4_1[hole] = -1;
      hole = hash_0;
      probeDistance = 0;
    } else {
      var otherHash = hash($this, $this.v4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.y4_1[hole] = index;
        $this.x4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
    patchAttemptsLeft = patchAttemptsLeft - 1 | 0;
    if (patchAttemptsLeft < 0) {
      $this.y4_1[hole] = -1;
      return Unit_instance;
    }
  }
}
function contentEquals($this, other) {
  return $this.d5_1 === other.l() && $this.q4(other.v1());
}
function Companion_3() {
  this.j5_1 = -1640531527;
  this.k5_1 = 8;
  this.l5_1 = 2;
  this.m5_1 = -1;
}
var Companion_instance_3;
function Companion_getInstance_3() {
  return Companion_instance_3;
}
function Itr(map) {
  this.n5_1 = map;
  this.o5_1 = 0;
  this.p5_1 = -1;
  this.q5_1 = this.n5_1.c5_1;
  this.r5();
}
protoOf(Itr).r5 = function () {
  while (this.o5_1 < this.n5_1.a5_1 && this.n5_1.x4_1[this.o5_1] < 0) {
    this.o5_1 = this.o5_1 + 1 | 0;
  }
};
protoOf(Itr).j = function () {
  return this.o5_1 < this.n5_1.a5_1;
};
protoOf(Itr).q2 = function () {
  this.s5();
  // Inline function 'kotlin.check' call
  if (!!(this.p5_1 === -1)) {
    var message = 'Call next() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.n5_1.j4();
  removeEntryAt(this.n5_1, this.p5_1);
  this.p5_1 = -1;
  this.q5_1 = this.n5_1.c5_1;
};
protoOf(Itr).s5 = function () {
  if (!(this.n5_1.c5_1 === this.q5_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).k = function () {
  this.s5();
  if (this.o5_1 >= this.n5_1.a5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.o5_1;
  this.o5_1 = _unary__edvuaz + 1 | 0;
  tmp.p5_1 = _unary__edvuaz;
  var result = this.n5_1.v4_1[this.p5_1];
  this.r5();
  return result;
};
function ValuesItr(map) {
  Itr.call(this, map);
}
protoOf(ValuesItr).k = function () {
  this.s5();
  if (this.o5_1 >= this.n5_1.a5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.o5_1;
  this.o5_1 = _unary__edvuaz + 1 | 0;
  tmp.p5_1 = _unary__edvuaz;
  var result = ensureNotNull(this.n5_1.w4_1)[this.p5_1];
  this.r5();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).k = function () {
  this.s5();
  if (this.o5_1 >= this.n5_1.a5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.o5_1;
  this.o5_1 = _unary__edvuaz + 1 | 0;
  tmp.p5_1 = _unary__edvuaz;
  var result = new EntryRef(this.n5_1, this.p5_1);
  this.r5();
  return result;
};
protoOf(EntriesItr).f6 = function () {
  if (this.o5_1 >= this.n5_1.a5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.o5_1;
  this.o5_1 = _unary__edvuaz + 1 | 0;
  tmp.p5_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.n5_1.v4_1[this.p5_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.n5_1.w4_1)[this.p5_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.r5();
  return result;
};
protoOf(EntriesItr).g6 = function (sb) {
  if (this.o5_1 >= this.n5_1.a5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.o5_1;
  this.o5_1 = _unary__edvuaz + 1 | 0;
  tmp.p5_1 = _unary__edvuaz;
  var key = this.n5_1.v4_1[this.p5_1];
  if (equals(key, this.n5_1))
    sb.j6('(this Map)');
  else
    sb.i6(key);
  sb.k6(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.n5_1.w4_1)[this.p5_1];
  if (equals(value, this.n5_1))
    sb.j6('(this Map)');
  else
    sb.i6(value);
  this.r5();
};
function EntryRef(map, index) {
  this.f5_1 = map;
  this.g5_1 = index;
  this.h5_1 = this.f5_1.c5_1;
}
protoOf(EntryRef).p1 = function () {
  checkForComodification(this);
  return this.f5_1.v4_1[this.g5_1];
};
protoOf(EntryRef).q1 = function () {
  checkForComodification(this);
  return ensureNotNull(this.f5_1.w4_1)[this.g5_1];
};
protoOf(EntryRef).equals = function (other) {
  var tmp;
  var tmp_0;
  if (!(other == null) ? isInterface(other, Entry) : false) {
    tmp_0 = equals(other.p1(), this.p1());
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = equals(other.q1(), this.q1());
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EntryRef).hashCode = function () {
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.p1();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = this.q1();
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
};
protoOf(EntryRef).toString = function () {
  return toString_0(this.p1()) + '=' + toString_0(this.q1());
};
function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
  this.v4_1 = keysArray;
  this.w4_1 = valuesArray;
  this.x4_1 = presenceArray;
  this.y4_1 = hashArray;
  this.z4_1 = maxProbeDistance;
  this.a5_1 = length;
  this.b5_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
  this.c5_1 = 0;
  this.d5_1 = 0;
  this.e5_1 = false;
}
protoOf(InternalHashMap).l = function () {
  return this.d5_1;
};
protoOf(InternalHashMap).s1 = function (value) {
  return findValue(this, value) >= 0;
};
protoOf(InternalHashMap).t1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.w4_1)[index];
};
protoOf(InternalHashMap).d4 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).p3 = function (key, value) {
  var index = addKey(this, key);
  var valuesArray = allocateValuesArray(this);
  if (index < 0) {
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    valuesArray[(-index | 0) - 1 | 0] = value;
    return oldValue;
  } else {
    valuesArray[index] = value;
    return null;
  }
};
protoOf(InternalHashMap).equals = function (other) {
  var tmp;
  if (other === this) {
    tmp = true;
  } else {
    var tmp_0;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp_0 = contentEquals(this, other);
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(InternalHashMap).hashCode = function () {
  var result = 0;
  var it = this.m4();
  while (it.j()) {
    result = result + it.f6() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.d5_1, 3) | 0);
  sb.j6('{');
  var i = 0;
  var it = this.m4();
  while (it.j()) {
    if (i > 0) {
      sb.j6(', ');
    }
    it.g6(sb);
    i = i + 1 | 0;
  }
  sb.j6('}');
  return sb.toString();
};
protoOf(InternalHashMap).j4 = function () {
  if (this.e5_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).p4 = function (entry) {
  var index = findKey(this, entry.p1());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.w4_1)[index], entry.q1());
};
protoOf(InternalHashMap).l6 = function (entry) {
  return this.p4(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).u4 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).i4 = function () {
  return new ValuesItr(this);
};
protoOf(InternalHashMap).m4 = function () {
  return new EntriesItr(this);
};
function InternalMap() {
}
function LinkedHashMap_init_$Init$($this) {
  HashMap_init_$Init$_0($this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$() {
  return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
  HashMap_init_$Init$_2(initialCapacity, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_0(initialCapacity) {
  return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
}
protoOf(LinkedHashMap).m2 = function () {
  return this.b4_1.j4();
};
function LinkedHashMap() {
}
function LinkedHashSet_init_$Init$($this) {
  HashSet_init_$Init$_0($this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$() {
  return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_0(elements, $this) {
  HashSet_init_$Init$_1(elements, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$_0(elements) {
  return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
  LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function LinkedHashSet_init_$Create$_1(initialCapacity) {
  return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
}
protoOf(LinkedHashSet).m2 = function () {
  return this.t4_1.j4();
};
function LinkedHashSet() {
}
function RandomAccess() {
}
function Exception_init_$Init$($this) {
  extendThrowable($this);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$() {
  var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$);
  return tmp;
}
function Exception_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$_0(message) {
  var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$_0);
  return tmp;
}
function Exception() {
  captureStack(this, Exception);
}
function IllegalArgumentException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$() {
  var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$);
  return tmp;
}
function IllegalArgumentException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$_0(message) {
  var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$_0);
  return tmp;
}
function IllegalArgumentException() {
  captureStack(this, IllegalArgumentException);
}
function IllegalStateException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$() {
  var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$);
  return tmp;
}
function IllegalStateException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$_0(message) {
  var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$_0);
  return tmp;
}
function IllegalStateException() {
  captureStack(this, IllegalStateException);
}
function UnsupportedOperationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$() {
  var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$);
  return tmp;
}
function UnsupportedOperationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$_0(message) {
  var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
  return tmp;
}
function UnsupportedOperationException() {
  captureStack(this, UnsupportedOperationException);
}
function RuntimeException_init_$Init$($this) {
  Exception_init_$Init$($this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$() {
  var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$);
  return tmp;
}
function RuntimeException_init_$Init$_0(message, $this) {
  Exception_init_$Init$_0(message, $this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$_0(message) {
  var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$_0);
  return tmp;
}
function RuntimeException() {
  captureStack(this, RuntimeException);
}
function NoSuchElementException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$() {
  var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$);
  return tmp;
}
function NoSuchElementException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$_0(message) {
  var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$_0);
  return tmp;
}
function NoSuchElementException() {
  captureStack(this, NoSuchElementException);
}
function Error_init_$Init$($this) {
  extendThrowable($this);
  Error_0.call($this);
  return $this;
}
function Error_init_$Create$() {
  var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
  captureStack(tmp, Error_init_$Create$);
  return tmp;
}
function Error_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Error_0.call($this);
  return $this;
}
function Error_0() {
  captureStack(this, Error_0);
}
function IndexOutOfBoundsException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$() {
  var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
  return tmp;
}
function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$_0(message) {
  var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
  return tmp;
}
function IndexOutOfBoundsException() {
  captureStack(this, IndexOutOfBoundsException);
}
function ConcurrentModificationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$() {
  var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$);
  return tmp;
}
function ConcurrentModificationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$_0(message) {
  var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
  return tmp;
}
function ConcurrentModificationException() {
  captureStack(this, ConcurrentModificationException);
}
function ArithmeticException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$() {
  var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$);
  return tmp;
}
function ArithmeticException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$_0(message) {
  var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$_0);
  return tmp;
}
function ArithmeticException() {
  captureStack(this, ArithmeticException);
}
function NumberFormatException_init_$Init$($this) {
  IllegalArgumentException_init_$Init$($this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$() {
  var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$);
  return tmp;
}
function NumberFormatException_init_$Init$_0(message, $this) {
  IllegalArgumentException_init_$Init$_0(message, $this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$_0(message) {
  var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$_0);
  return tmp;
}
function NumberFormatException() {
  captureStack(this, NumberFormatException);
}
function NullPointerException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NullPointerException.call($this);
  return $this;
}
function NullPointerException_init_$Create$() {
  var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
  captureStack(tmp, NullPointerException_init_$Create$);
  return tmp;
}
function NullPointerException() {
  captureStack(this, NullPointerException);
}
function NoWhenBranchMatchedException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoWhenBranchMatchedException.call($this);
  return $this;
}
function NoWhenBranchMatchedException_init_$Create$() {
  var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
  captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
  return tmp;
}
function NoWhenBranchMatchedException() {
  captureStack(this, NoWhenBranchMatchedException);
}
function ClassCastException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ClassCastException.call($this);
  return $this;
}
function ClassCastException_init_$Create$() {
  var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
  captureStack(tmp, ClassCastException_init_$Create$);
  return tmp;
}
function ClassCastException() {
  captureStack(this, ClassCastException);
}
function lazy(initializer) {
  return new UnsafeLazyImpl(initializer);
}
function fillFrom(src, dst) {
  var srcLen = src.length;
  var dstLen = dst.length;
  var index = 0;
  // Inline function 'kotlin.js.unsafeCast' call
  var arr = dst;
  while (index < srcLen && index < dstLen) {
    var tmp = index;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    arr[tmp] = src[_unary__edvuaz];
  }
  return dst;
}
function arrayCopyResize(source, newSize, defaultValue) {
  // Inline function 'kotlin.js.unsafeCast' call
  var result = source.slice(0, newSize);
  // Inline function 'kotlin.copyArrayType' call
  if (source.$type$ !== undefined) {
    result.$type$ = source.$type$;
  }
  var index = source.length;
  if (newSize > index) {
    // Inline function 'kotlin.js.asDynamic' call
    result.length = newSize;
    while (index < newSize) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = defaultValue;
    }
  }
  return result;
}
function abs_0(n) {
  return n < 0 ? -n | 0 | 0 : n;
}
function round(x) {
  if (!(x % 0.5 === 0.0)) {
    return Math.round(x);
  }
  // Inline function 'kotlin.math.floor' call
  var floor = Math.floor(x);
  var tmp;
  if (floor % 2 === 0.0) {
    tmp = floor;
  } else {
    // Inline function 'kotlin.math.ceil' call
    tmp = Math.ceil(x);
  }
  return tmp;
}
function KProperty1() {
}
function reset(_this__u8e3s4) {
  _this__u8e3s4.lastIndex = 0;
}
function StringBuilder_init_$Init$(capacity, $this) {
  StringBuilder_init_$Init$_0($this);
  return $this;
}
function StringBuilder_init_$Create$(capacity) {
  return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_0($this) {
  StringBuilder.call($this, '');
  return $this;
}
function StringBuilder_init_$Create$_0() {
  return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
}
function StringBuilder(content) {
  this.h6_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.h6_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.h6_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).c = function (startIndex, endIndex) {
  return substring(this.h6_1, startIndex, endIndex);
};
protoOf(StringBuilder).k6 = function (value) {
  this.h6_1 = this.h6_1 + toString(value);
  return this;
};
protoOf(StringBuilder).h = function (value) {
  this.h6_1 = this.h6_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).t6 = function (value, startIndex, endIndex) {
  return this.u6(value == null ? 'null' : value, startIndex, endIndex);
};
protoOf(StringBuilder).i6 = function (value) {
  this.h6_1 = this.h6_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).j6 = function (value) {
  var tmp = this;
  var tmp_0 = this.h6_1;
  tmp.h6_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.h6_1;
};
protoOf(StringBuilder).u6 = function (value, startIndex, endIndex) {
  var stringCsq = toString_1(value);
  Companion_instance_5.v6(startIndex, endIndex, stringCsq.length);
  this.h6_1 = this.h6_1 + substring(stringCsq, startIndex, endIndex);
  return this;
};
function uppercaseChar(_this__u8e3s4) {
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  var uppercase = toString(_this__u8e3s4).toUpperCase();
  return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
}
function isLetter(_this__u8e3s4) {
  if ((_Char___init__impl__6a9atx(97) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(122) : false) || (_Char___init__impl__6a9atx(65) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(90) : false)) {
    return true;
  }
  if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
    return false;
  }
  return isLetterImpl(_this__u8e3s4);
}
function isWhitespace(_this__u8e3s4) {
  return isWhitespaceImpl(_this__u8e3s4);
}
function checkRadix(radix) {
  if (!(2 <= radix ? radix <= 36 : false)) {
    throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
  }
  return radix;
}
function toDoubleOrNull(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.takeIf' call
  var this_0 = +_this__u8e3s4;
  var tmp;
  if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  return tmp;
}
function toInt(_this__u8e3s4) {
  var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    numberFormatError(_this__u8e3s4);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function isNaN_1(_this__u8e3s4) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  switch (_this__u8e3s4.toLowerCase()) {
    case 'nan':
    case '+nan':
    case '-nan':
      return true;
    default:
      return false;
  }
}
function digitOf(char, radix) {
  // Inline function 'kotlin.let' call
  var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
  return it >= radix ? -1 : it;
}
function Regex_init_$Init$(pattern, $this) {
  Regex.call($this, pattern, emptySet());
  return $this;
}
function Regex_init_$Create$(pattern) {
  return Regex_init_$Init$(pattern, objectCreate(protoOf(Regex)));
}
function Companion_4() {
  Companion_instance_4 = this;
  this.w6_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
  this.x6_1 = new RegExp('[\\\\$]', 'g');
  this.y6_1 = new RegExp('\\$', 'g');
}
protoOf(Companion_4).z6 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.w6_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '\\$&');
};
protoOf(Companion_4).a7 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.y6_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '$$$$');
};
var Companion_instance_4;
function Companion_getInstance_4() {
  if (Companion_instance_4 == null)
    new Companion_4();
  return Companion_instance_4;
}
function Regex$findAll$lambda(this$0, $input, $startIndex) {
  return function () {
    return this$0.g7($input, $startIndex);
  };
}
function Regex$findAll$lambda_0(match) {
  return match.k();
}
function Regex$replace$lambda($replacement) {
  return function (it) {
    return substituteGroupRefs(it, $replacement);
  };
}
function Regex(pattern, options) {
  Companion_getInstance_4();
  this.b7_1 = pattern;
  this.c7_1 = toSet_0(options);
  this.d7_1 = new RegExp(pattern, toFlags(options, 'gu'));
  this.e7_1 = null;
  this.f7_1 = null;
}
protoOf(Regex).h7 = function (input) {
  reset(this.d7_1);
  return this.d7_1.test(toString_1(input));
};
protoOf(Regex).g7 = function (input, startIndex) {
  if (startIndex < 0 || startIndex > charSequenceLength(input)) {
    throw IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
  }
  return findNext(this.d7_1, toString_1(input), startIndex, this.d7_1);
};
protoOf(Regex).i7 = function (input, startIndex, $super) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  return $super === VOID ? this.g7(input, startIndex) : $super.g7.call(this, input, startIndex);
};
protoOf(Regex).j7 = function (input, startIndex) {
  if (startIndex < 0 || startIndex > charSequenceLength(input)) {
    throw IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
  }
  var tmp = Regex$findAll$lambda(this, input, startIndex);
  return generateSequence(tmp, Regex$findAll$lambda_0);
};
protoOf(Regex).k7 = function (input, startIndex, $super) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  return $super === VOID ? this.j7(input, startIndex) : $super.j7.call(this, input, startIndex);
};
protoOf(Regex).l7 = function (input, replacement) {
  if (!contains_0(replacement, _Char___init__impl__6a9atx(92)) && !contains_0(replacement, _Char___init__impl__6a9atx(36))) {
    var tmp0 = toString_1(input);
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.d7_1;
    // Inline function 'kotlin.js.asDynamic' call
    return tmp0.replace(pattern, replacement);
  }
  return this.m7(input, Regex$replace$lambda(replacement));
};
protoOf(Regex).m7 = function (input, transform) {
  var match = this.i7(input);
  if (match == null)
    return toString_1(input);
  var lastStart = 0;
  var length = charSequenceLength(input);
  var sb = StringBuilder_init_$Create$(length);
  do {
    var foundMatch = ensureNotNull(match);
    sb.t6(input, lastStart, foundMatch.n7().r7());
    sb.h(transform(foundMatch));
    lastStart = foundMatch.n7().s7() + 1 | 0;
    match = foundMatch.k();
  }
   while (lastStart < length && !(match == null));
  if (lastStart < length) {
    sb.t6(input, lastStart, length);
  }
  return sb.toString();
};
protoOf(Regex).t7 = function (input, limit) {
  requireNonNegativeLimit(limit);
  // Inline function 'kotlin.let' call
  var it = this.k7(input);
  var matches = limit === 0 ? it : take_0(it, limit - 1 | 0);
  // Inline function 'kotlin.collections.mutableListOf' call
  var result = ArrayList_init_$Create$();
  var lastStart = 0;
  var _iterator__ex2g4s = matches.i();
  while (_iterator__ex2g4s.j()) {
    var match = _iterator__ex2g4s.k();
    result.g(toString_1(charSequenceSubSequence(input, lastStart, match.n7().r7())));
    lastStart = match.n7().s7() + 1 | 0;
  }
  result.g(toString_1(charSequenceSubSequence(input, lastStart, charSequenceLength(input))));
  return result;
};
protoOf(Regex).toString = function () {
  return this.d7_1.toString();
};
function MatchGroup(value) {
  this.u7_1 = value;
}
protoOf(MatchGroup).toString = function () {
  return 'MatchGroup(value=' + this.u7_1 + ')';
};
protoOf(MatchGroup).hashCode = function () {
  return getStringHashCode(this.u7_1);
};
protoOf(MatchGroup).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof MatchGroup))
    return false;
  if (!(this.u7_1 === other.u7_1))
    return false;
  return true;
};
function toFlags(_this__u8e3s4, prepend) {
  return joinToString_0(_this__u8e3s4, '', prepend, VOID, VOID, VOID, toFlags$lambda);
}
function findNext(_this__u8e3s4, input, from, nextPattern) {
  _this__u8e3s4.lastIndex = from;
  var match = _this__u8e3s4.exec(input);
  if (match == null)
    return null;
  var range = numberRangeToNumber(match.index, _this__u8e3s4.lastIndex - 1 | 0);
  return new findNext$1(range, match, nextPattern, input);
}
function substituteGroupRefs(match, replacement) {
  var index = 0;
  var result = StringBuilder_init_$Create$_0();
  while (index < replacement.length) {
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var char = charCodeAt(replacement, _unary__edvuaz);
    if (char === _Char___init__impl__6a9atx(92)) {
      if (index === replacement.length)
        throw IllegalArgumentException_init_$Create$_0('The Char to be escaped is missing');
      var _unary__edvuaz_0 = index;
      index = _unary__edvuaz_0 + 1 | 0;
      result.k6(charCodeAt(replacement, _unary__edvuaz_0));
    } else if (char === _Char___init__impl__6a9atx(36)) {
      if (index === replacement.length)
        throw IllegalArgumentException_init_$Create$_0('Capturing group index is missing');
      if (charCodeAt(replacement, index) === _Char___init__impl__6a9atx(123)) {
        index = index + 1 | 0;
        var endIndex = readGroupName(replacement, index);
        if (index === endIndex)
          throw IllegalArgumentException_init_$Create$_0('Named capturing group reference should have a non-empty name');
        if (endIndex === replacement.length || !(charCodeAt(replacement, endIndex) === _Char___init__impl__6a9atx(125)))
          throw IllegalArgumentException_init_$Create$_0("Named capturing group reference is missing trailing '}'");
        var groupName = substring(replacement, index, endIndex);
        var tmp0_safe_receiver = get(match.v7(), groupName);
        var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u7_1;
        result.j6(tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
        index = endIndex + 1 | 0;
      } else {
        var containsArg = charCodeAt(replacement, index);
        if (!(_Char___init__impl__6a9atx(48) <= containsArg ? containsArg <= _Char___init__impl__6a9atx(57) : false))
          throw IllegalArgumentException_init_$Create$_0('Invalid capturing group reference');
        var groups = match.v7();
        var endIndex_0 = readGroupIndex(replacement, index, groups.l());
        var groupIndex = toInt(substring(replacement, index, endIndex_0));
        if (groupIndex >= groups.l())
          throw IndexOutOfBoundsException_init_$Create$_0('Group with index ' + groupIndex + ' does not exist');
        var tmp2_safe_receiver = groups.p(groupIndex);
        var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.u7_1;
        result.j6(tmp3_elvis_lhs == null ? '' : tmp3_elvis_lhs);
        index = endIndex_0;
      }
    } else {
      result.k6(char);
    }
  }
  return result.toString();
}
function readGroupName(_this__u8e3s4, startIndex) {
  var index = startIndex;
  $l$loop: while (index < _this__u8e3s4.length) {
    if (charCodeAt(_this__u8e3s4, index) === _Char___init__impl__6a9atx(125)) {
      break $l$loop;
    } else {
      index = index + 1 | 0;
    }
  }
  return index;
}
function get(_this__u8e3s4, name) {
  var tmp0_elvis_lhs = isInterface(_this__u8e3s4, MatchNamedGroupCollection) ? _this__u8e3s4 : null;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw UnsupportedOperationException_init_$Create$_0('Retrieving groups by name is not supported on this platform.');
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var namedGroups = tmp;
  return namedGroups.w7(name);
}
function readGroupIndex(_this__u8e3s4, startIndex, groupCount) {
  var index = startIndex + 1 | 0;
  var groupIndex = Char__minus_impl_a2frrh(charCodeAt(_this__u8e3s4, startIndex), _Char___init__impl__6a9atx(48));
  $l$loop_0: while (true) {
    var tmp;
    if (index < _this__u8e3s4.length) {
      var containsArg = charCodeAt(_this__u8e3s4, index);
      tmp = _Char___init__impl__6a9atx(48) <= containsArg ? containsArg <= _Char___init__impl__6a9atx(57) : false;
    } else {
      tmp = false;
    }
    if (!tmp) {
      break $l$loop_0;
    }
    var newGroupIndex = imul_0(groupIndex, 10) + Char__minus_impl_a2frrh(charCodeAt(_this__u8e3s4, index), _Char___init__impl__6a9atx(48)) | 0;
    if (0 <= newGroupIndex ? newGroupIndex < groupCount : false) {
      groupIndex = newGroupIndex;
      index = index + 1 | 0;
    } else {
      break $l$loop_0;
    }
  }
  return index;
}
function toFlags$lambda(it) {
  return it.z7_1;
}
function findNext$o$groups$o$iterator$lambda(this$0) {
  return function (it) {
    return this$0.p(it);
  };
}
function hasOwnPrototypeProperty($this, o, name) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Object.prototype.hasOwnProperty.call(o, name);
}
function advanceToNextCharacter($this, index) {
  if (index < get_lastIndex_1($this.i8_1)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var code1 = $this.i8_1.charCodeAt(index);
    if (55296 <= code1 ? code1 <= 56319 : false) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var code2 = $this.i8_1.charCodeAt(index + 1 | 0);
      if (56320 <= code2 ? code2 <= 57343 : false) {
        return index + 2 | 0;
      }
    }
  }
  return index + 1 | 0;
}
function findNext$1$groups$1($match, this$0) {
  this.a8_1 = $match;
  this.b8_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(findNext$1$groups$1).l = function () {
  return this.a8_1.length;
};
protoOf(findNext$1$groups$1).i = function () {
  var tmp = asSequence(get_indices(this));
  return map(tmp, findNext$o$groups$o$iterator$lambda(this)).i();
};
protoOf(findNext$1$groups$1).p = function (index) {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_safe_receiver = this.a8_1[index];
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = new MatchGroup(tmp0_safe_receiver);
  }
  return tmp;
};
protoOf(findNext$1$groups$1).w7 = function (name) {
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_elvis_lhs = this.a8_1.groups;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalArgumentException_init_$Create$_0('Capturing group with name {' + name + '} does not exist. No named capturing group was defined in Regex');
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var groups = tmp;
  if (!hasOwnPrototypeProperty(this.b8_1, groups, name))
    throw IllegalArgumentException_init_$Create$_0('Capturing group with name {' + name + '} does not exist');
  var value = groups[name];
  var tmp_0;
  if (value == undefined) {
    tmp_0 = null;
  } else {
    tmp_0 = new MatchGroup((!(value == null) ? typeof value === 'string' : false) ? value : THROW_CCE());
  }
  return tmp_0;
};
function findNext$1($range, $match, $nextPattern, $input) {
  this.f8_1 = $range;
  this.g8_1 = $match;
  this.h8_1 = $nextPattern;
  this.i8_1 = $input;
  this.c8_1 = $range;
  var tmp = this;
  tmp.d8_1 = new findNext$1$groups$1($match, this);
  this.e8_1 = null;
}
protoOf(findNext$1).n7 = function () {
  return this.c8_1;
};
protoOf(findNext$1).q1 = function () {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = this.g8_1[0];
  return ensureNotNull(tmp$ret$1);
};
protoOf(findNext$1).v7 = function () {
  return this.d8_1;
};
protoOf(findNext$1).k = function () {
  return findNext(this.h8_1, this.i8_1, this.f8_1.q() ? advanceToNextCharacter(this, this.f8_1.r7()) : this.f8_1.s7() + 1 | 0, this.h8_1);
};
var STRING_CASE_INSENSITIVE_ORDER;
function substring(_this__u8e3s4, startIndex, endIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex, endIndex);
}
function substring_0(_this__u8e3s4, startIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex);
}
function compareTo_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  _init_properties_stringJs_kt__bg7zye();
  if (ignoreCase) {
    var n1 = _this__u8e3s4.length;
    var n2 = other.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var min = Math.min(n1, n2);
    if (min === 0)
      return n1 - n2 | 0;
    var inductionVariable = 0;
    if (inductionVariable < min)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var thisChar = charCodeAt(_this__u8e3s4, index);
        var otherChar = charCodeAt(other, index);
        if (!(thisChar === otherChar)) {
          thisChar = uppercaseChar(thisChar);
          otherChar = uppercaseChar(otherChar);
          if (!(thisChar === otherChar)) {
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_0 = thisChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$3 = toString(this_0).toLowerCase();
            thisChar = charCodeAt(tmp$ret$3, 0);
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_1 = otherChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$7 = toString(this_1).toLowerCase();
            otherChar = charCodeAt(tmp$ret$7, 0);
            if (!(thisChar === otherChar)) {
              return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
            }
          }
        }
      }
       while (inductionVariable < min);
    return n1 - n2 | 0;
  } else {
    return compareTo(_this__u8e3s4, other);
  }
}
function sam$kotlin_Comparator$0(function_0) {
  this.j8_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).k8 = function (a, b) {
  return this.j8_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.k8(a, b);
};
protoOf(sam$kotlin_Comparator$0).g2 = function () {
  return this.j8_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.g2(), other.g2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0).hashCode = function () {
  return hashCode_0(this.g2());
};
function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
  _init_properties_stringJs_kt__bg7zye();
  return compareTo_0(a, b, true);
}
var properties_initialized_stringJs_kt_nta8o4;
function _init_properties_stringJs_kt__bg7zye() {
  if (!properties_initialized_stringJs_kt_nta8o4) {
    properties_initialized_stringJs_kt_nta8o4 = true;
    var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
    STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
  }
}
function replace(_this__u8e3s4, oldValue, newValue, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp2 = new RegExp(Companion_getInstance_4().z6(oldValue), ignoreCase ? 'gui' : 'gu');
  // Inline function 'kotlin.text.nativeReplace' call
  var replacement = Companion_getInstance_4().a7(newValue);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.replace(tmp2, replacement);
}
function replace_0(_this__u8e3s4, oldChar, newChar, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp2 = new RegExp(Companion_getInstance_4().z6(toString(oldChar)), ignoreCase ? 'gui' : 'gu');
  // Inline function 'kotlin.text.nativeReplace' call
  var replacement = toString(newChar);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.replace(tmp2, replacement);
}
function endsWith(_this__u8e3s4, suffix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeEndsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.endsWith(suffix);
  } else
    return regionMatches(_this__u8e3s4, _this__u8e3s4.length - suffix.length | 0, suffix, 0, suffix.length, ignoreCase);
}
function startsWith(_this__u8e3s4, prefix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeStartsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.startsWith(prefix, 0);
  } else
    return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
}
function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
}
function AbstractCollection$toString$lambda(this$0) {
  return function (it) {
    return it === this$0 ? '(this Collection)' : toString_0(it);
  };
}
function AbstractCollection() {
}
protoOf(AbstractCollection).s = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.q();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = this.i();
    while (_iterator__ex2g4s.j()) {
      var element_0 = _iterator__ex2g4s.k();
      if (equals(element_0, element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).o1 = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.q();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = elements.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!this.s(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).q = function () {
  return this.l() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function SubList_0(list, fromIndex, toIndex) {
  AbstractList.call(this);
  this.l8_1 = list;
  this.m8_1 = fromIndex;
  this.n8_1 = 0;
  Companion_instance_5.f3(this.m8_1, toIndex, this.l8_1.l());
  this.n8_1 = toIndex - this.m8_1 | 0;
}
protoOf(SubList_0).p = function (index) {
  Companion_instance_5.h3(index, this.n8_1);
  return this.l8_1.p(this.m8_1 + index | 0);
};
protoOf(SubList_0).l = function () {
  return this.n8_1;
};
protoOf(SubList_0).n1 = function (fromIndex, toIndex) {
  Companion_instance_5.f3(fromIndex, toIndex, this.n8_1);
  return new SubList_0(this.l8_1, this.m8_1 + fromIndex | 0, this.m8_1 + toIndex | 0);
};
function IteratorImpl_0($outer) {
  this.p8_1 = $outer;
  this.o8_1 = 0;
}
protoOf(IteratorImpl_0).j = function () {
  return this.o8_1 < this.p8_1.l();
};
protoOf(IteratorImpl_0).k = function () {
  if (!this.j())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.o8_1;
  this.o8_1 = _unary__edvuaz + 1 | 0;
  return this.p8_1.p(_unary__edvuaz);
};
function ListIteratorImpl_0($outer, index) {
  this.s8_1 = $outer;
  IteratorImpl_0.call(this, $outer);
  Companion_instance_5.y2(index, this.s8_1.l());
  this.o8_1 = index;
}
protoOf(ListIteratorImpl_0).z2 = function () {
  return this.o8_1 > 0;
};
protoOf(ListIteratorImpl_0).a3 = function () {
  if (!this.z2())
    throw NoSuchElementException_init_$Create$();
  this.o8_1 = this.o8_1 - 1 | 0;
  return this.s8_1.p(this.o8_1);
};
function Companion_5() {
  this.x2_1 = 2147483639;
}
protoOf(Companion_5).h3 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).y2 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).f3 = function (fromIndex, toIndex, size) {
  if (fromIndex < 0 || toIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
  }
  if (fromIndex > toIndex) {
    throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
  }
};
protoOf(Companion_5).v6 = function (startIndex, endIndex, size) {
  if (startIndex < 0 || endIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
  }
  if (startIndex > endIndex) {
    throw IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
  }
};
protoOf(Companion_5).i5 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_5).j3 = function (c) {
  var hashCode = 1;
  var _iterator__ex2g4s = c.i();
  while (_iterator__ex2g4s.j()) {
    var e = _iterator__ex2g4s.k();
    var tmp = imul_0(31, hashCode);
    var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_5).i3 = function (c, other) {
  if (!(c.l() === other.l()))
    return false;
  var otherIterator = other.i();
  var _iterator__ex2g4s = c.i();
  while (_iterator__ex2g4s.j()) {
    var elem = _iterator__ex2g4s.k();
    var elemOther = otherIterator.k();
    if (!equals(elem, elemOther)) {
      return false;
    }
  }
  return true;
};
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function AbstractList() {
  AbstractCollection.call(this);
}
protoOf(AbstractList).i = function () {
  return new IteratorImpl_0(this);
};
protoOf(AbstractList).u = function (element) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (equals(item, element)) {
        tmp$ret$1 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$1 = -1;
  }
  return tmp$ret$1;
};
protoOf(AbstractList).t = function (index) {
  return new ListIteratorImpl_0(this, index);
};
protoOf(AbstractList).n1 = function (fromIndex, toIndex) {
  return new SubList_0(this, fromIndex, toIndex);
};
protoOf(AbstractList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_5.i3(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_5.j3(this);
};
function AbstractMap$values$1$iterator$1($entryIterator) {
  this.t8_1 = $entryIterator;
}
protoOf(AbstractMap$values$1$iterator$1).j = function () {
  return this.t8_1.j();
};
protoOf(AbstractMap$values$1$iterator$1).k = function () {
  return this.t8_1.k().q1();
};
function toString_2($this, entry) {
  return toString_3($this, entry.p1()) + '=' + toString_3($this, entry.q1());
}
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.v1();
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (equals(element.p1(), key)) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  return tmp$ret$1;
}
function Companion_6() {
}
var Companion_instance_6;
function Companion_getInstance_6() {
  return Companion_instance_6;
}
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_2(this$0, it);
  };
}
function AbstractMap$values$1(this$0) {
  this.u8_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(AbstractMap$values$1).f4 = function (element) {
  return this.u8_1.s1(element);
};
protoOf(AbstractMap$values$1).s = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.f4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(AbstractMap$values$1).i = function () {
  var entryIterator = this.u8_1.v1().i();
  return new AbstractMap$values$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$values$1).l = function () {
  return this.u8_1.l();
};
function AbstractMap() {
  this.q3_1 = null;
  this.r3_1 = null;
}
protoOf(AbstractMap).r1 = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).s1 = function (value) {
  var tmp0 = this.v1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.q();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (equals(element.q1(), value)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).s3 = function (entry) {
  if (!(!(entry == null) ? isInterface(entry, Entry) : false))
    return false;
  var key = entry.p1();
  var value = entry.q1();
  // Inline function 'kotlin.collections.get' call
  var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).t1(key);
  if (!equals(value, ourValue)) {
    return false;
  }
  var tmp;
  if (ourValue == null) {
    // Inline function 'kotlin.collections.containsKey' call
    tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).r1(key);
  } else {
    tmp = false;
  }
  if (tmp) {
    return false;
  }
  return true;
};
protoOf(AbstractMap).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtMap) : false))
    return false;
  if (!(this.l() === other.l()))
    return false;
  var tmp0 = other.v1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.q();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!this.s3(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).t1 = function (key) {
  var tmp0_safe_receiver = implFindEntry(this, key);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q1();
};
protoOf(AbstractMap).hashCode = function () {
  return hashCode_0(this.v1());
};
protoOf(AbstractMap).q = function () {
  return this.l() === 0;
};
protoOf(AbstractMap).l = function () {
  return this.v1().l();
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.v1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
protoOf(AbstractMap).u1 = function () {
  if (this.r3_1 == null) {
    var tmp = this;
    tmp.r3_1 = new AbstractMap$values$1(this);
  }
  return ensureNotNull(this.r3_1);
};
function Companion_7() {
}
protoOf(Companion_7).u3 = function (c) {
  var hashCode = 0;
  var _iterator__ex2g4s = c.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp = hashCode;
    var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_7).t3 = function (c, other) {
  if (!(c.l() === other.l()))
    return false;
  return c.o1(other);
};
var Companion_instance_7;
function Companion_getInstance_7() {
  return Companion_instance_7;
}
function collectionToArrayCommonImpl(collection) {
  if (collection.q()) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  }
  // Inline function 'kotlin.arrayOfNulls' call
  var size = collection.l();
  var destination = Array(size);
  var iterator = collection.i();
  var index = 0;
  while (iterator.j()) {
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    destination[_unary__edvuaz] = iterator.k();
  }
  return destination;
}
function emptyList() {
  return EmptyList_getInstance();
}
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function get_indices(_this__u8e3s4) {
  return numberRangeToNumber(0, _this__u8e3s4.l() - 1 | 0);
}
function EmptyList() {
  EmptyList_instance = this;
  this.v8_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.q();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyList).hashCode = function () {
  return 1;
};
protoOf(EmptyList).toString = function () {
  return '[]';
};
protoOf(EmptyList).l = function () {
  return 0;
};
protoOf(EmptyList).q = function () {
  return true;
};
protoOf(EmptyList).w8 = function (element) {
  return false;
};
protoOf(EmptyList).s = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.w8(tmp);
};
protoOf(EmptyList).p = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).x8 = function (element) {
  return -1;
};
protoOf(EmptyList).u = function (element) {
  if (!false)
    return -1;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.x8(tmp);
};
protoOf(EmptyList).i = function () {
  return EmptyIterator_instance;
};
protoOf(EmptyList).t = function (index) {
  if (!(index === 0))
    throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
  return EmptyIterator_instance;
};
protoOf(EmptyList).n1 = function (fromIndex, toIndex) {
  if (fromIndex === 0 && toIndex === 0)
    return this;
  throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex);
};
var EmptyList_instance;
function EmptyList_getInstance() {
  if (EmptyList_instance == null)
    new EmptyList();
  return EmptyList_instance;
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.l() - 1 | 0;
}
function EmptyIterator() {
}
protoOf(EmptyIterator).j = function () {
  return false;
};
protoOf(EmptyIterator).z2 = function () {
  return false;
};
protoOf(EmptyIterator).k = function () {
  throw NoSuchElementException_init_$Create$();
};
protoOf(EmptyIterator).a3 = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.l()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.p(0));
    default:
      return _this__u8e3s4;
  }
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.l();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.y8(key);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.getOrElseNullable' call
    var value = _this__u8e3s4.t1(key);
    if (value == null && !_this__u8e3s4.r1(key)) {
      throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
    } else {
      tmp$ret$0 = (value == null ? true : !(value == null)) ? value : THROW_CCE();
      break $l$block;
    }
  }
  return tmp$ret$0;
}
function MapWithDefault() {
}
function emptyMap() {
  var tmp = EmptyMap_getInstance();
  return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
}
function mapOf(pairs) {
  return pairs.length > 0 ? toMap(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
}
function getValue(_this__u8e3s4, key) {
  return getOrImplicitDefault(_this__u8e3s4, key);
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.z8_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.q();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyMap).hashCode = function () {
  return 0;
};
protoOf(EmptyMap).toString = function () {
  return '{}';
};
protoOf(EmptyMap).l = function () {
  return 0;
};
protoOf(EmptyMap).q = function () {
  return true;
};
protoOf(EmptyMap).a9 = function (key) {
  return false;
};
protoOf(EmptyMap).r1 = function (key) {
  if (!(key == null ? true : !(key == null)))
    return false;
  return this.a9((key == null ? true : !(key == null)) ? key : THROW_CCE());
};
protoOf(EmptyMap).b9 = function (key) {
  return null;
};
protoOf(EmptyMap).t1 = function (key) {
  if (!(key == null ? true : !(key == null)))
    return null;
  return this.b9((key == null ? true : !(key == null)) ? key : THROW_CCE());
};
protoOf(EmptyMap).v1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).u1 = function () {
  return EmptyList_getInstance();
};
var EmptyMap_instance;
function EmptyMap_getInstance() {
  if (EmptyMap_instance == null)
    new EmptyMap();
  return EmptyMap_instance;
}
function toMap(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll(destination, _this__u8e3s4);
  return destination;
}
function putAll(_this__u8e3s4, pairs) {
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var key = _destruct__k2r9zo.e9();
    var value = _destruct__k2r9zo.f9();
    _this__u8e3s4.p3(key, value);
  }
}
function removeLastOrNull(_this__u8e3s4) {
  return _this__u8e3s4.q() ? null : _this__u8e3s4.s2(get_lastIndex_0(_this__u8e3s4));
}
function addAll(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection))
    return _this__u8e3s4.r(elements);
  else {
    var result = false;
    var _iterator__ex2g4s = elements.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (_this__u8e3s4.g(item))
        result = true;
    }
    return result;
  }
}
function convertToListIfNotCollection(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4;
  } else {
    tmp = toList(_this__u8e3s4);
  }
  return tmp;
}
function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
  var result = false;
  // Inline function 'kotlin.with' call
  var $this$with = _this__u8e3s4.i();
  while ($this$with.j())
    if (predicate($this$with.k()) === predicateResultToRemove) {
      $this$with.q2();
      result = true;
    }
  return result;
}
function removeAll(_this__u8e3s4, predicate) {
  return filterInPlace(_this__u8e3s4, predicate, true);
}
function IntIterator() {
}
protoOf(IntIterator).k = function () {
  return this.g9();
};
function asReversed(_this__u8e3s4) {
  return new ReversedListReadOnly(_this__u8e3s4);
}
function ReversedListReadOnly$listIterator$1(this$0, $index) {
  this.i9_1 = this$0;
  this.h9_1 = this$0.j9_1.t(reversePositionIndex(this$0, $index));
}
protoOf(ReversedListReadOnly$listIterator$1).j = function () {
  return this.h9_1.z2();
};
protoOf(ReversedListReadOnly$listIterator$1).z2 = function () {
  return this.h9_1.j();
};
protoOf(ReversedListReadOnly$listIterator$1).k = function () {
  return this.h9_1.a3();
};
protoOf(ReversedListReadOnly$listIterator$1).a3 = function () {
  return this.h9_1.k();
};
function ReversedListReadOnly(delegate) {
  AbstractList.call(this);
  this.j9_1 = delegate;
}
protoOf(ReversedListReadOnly).l = function () {
  return this.j9_1.l();
};
protoOf(ReversedListReadOnly).p = function (index) {
  return this.j9_1.p(reverseElementIndex(this, index));
};
protoOf(ReversedListReadOnly).i = function () {
  return this.t(0);
};
protoOf(ReversedListReadOnly).t = function (index) {
  return new ReversedListReadOnly$listIterator$1(this, index);
};
function reverseElementIndex(_this__u8e3s4, index) {
  var tmp;
  if (0 <= index ? index <= get_lastIndex_0(_this__u8e3s4) : false) {
    tmp = get_lastIndex_0(_this__u8e3s4) - index | 0;
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('Element index ' + index + ' must be in range [' + numberRangeToNumber(0, get_lastIndex_0(_this__u8e3s4)).toString() + '].');
  }
  return tmp;
}
function reversePositionIndex(_this__u8e3s4, index) {
  var tmp;
  if (0 <= index ? index <= _this__u8e3s4.l() : false) {
    tmp = _this__u8e3s4.l() - index | 0;
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('Position index ' + index + ' must be in range [' + numberRangeToNumber(0, _this__u8e3s4.l()).toString() + '].');
  }
  return tmp;
}
function TransformingSequence$iterator$1(this$0) {
  this.l9_1 = this$0;
  this.k9_1 = this$0.m9_1.i();
}
protoOf(TransformingSequence$iterator$1).k = function () {
  return this.l9_1.n9_1(this.k9_1.k());
};
protoOf(TransformingSequence$iterator$1).j = function () {
  return this.k9_1.j();
};
function TransformingSequence(sequence, transformer) {
  this.m9_1 = sequence;
  this.n9_1 = transformer;
}
protoOf(TransformingSequence).i = function () {
  return new TransformingSequence$iterator$1(this);
};
function generateSequence(seedFunction, nextFunction) {
  return new GeneratorSequence(seedFunction, nextFunction);
}
function calcNext($this) {
  $this.o9_1 = $this.p9_1 === -2 ? $this.q9_1.r9_1() : $this.q9_1.s9_1(ensureNotNull($this.o9_1));
  $this.p9_1 = $this.o9_1 == null ? 0 : 1;
}
function GeneratorSequence$iterator$1(this$0) {
  this.q9_1 = this$0;
  this.o9_1 = null;
  this.p9_1 = -2;
}
protoOf(GeneratorSequence$iterator$1).k = function () {
  if (this.p9_1 < 0) {
    calcNext(this);
  }
  if (this.p9_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.o9_1;
  var result = !(tmp == null) ? tmp : THROW_CCE();
  this.p9_1 = -1;
  return result;
};
protoOf(GeneratorSequence$iterator$1).j = function () {
  if (this.p9_1 < 0) {
    calcNext(this);
  }
  return this.p9_1 === 1;
};
function GeneratorSequence(getInitialValue, getNextValue) {
  this.r9_1 = getInitialValue;
  this.s9_1 = getNextValue;
}
protoOf(GeneratorSequence).i = function () {
  return new GeneratorSequence$iterator$1(this);
};
function emptySequence() {
  return EmptySequence_instance;
}
function DropTakeSequence() {
}
function TakeSequence$iterator$1(this$0) {
  this.t9_1 = this$0.w9_1;
  this.u9_1 = this$0.v9_1.i();
}
protoOf(TakeSequence$iterator$1).k = function () {
  if (this.t9_1 === 0)
    throw NoSuchElementException_init_$Create$();
  this.t9_1 = this.t9_1 - 1 | 0;
  return this.u9_1.k();
};
protoOf(TakeSequence$iterator$1).j = function () {
  return this.t9_1 > 0 && this.u9_1.j();
};
function TakeSequence(sequence, count) {
  this.v9_1 = sequence;
  this.w9_1 = count;
  // Inline function 'kotlin.require' call
  if (!(this.w9_1 >= 0)) {
    var message = 'count must be non-negative, but was ' + this.w9_1 + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(TakeSequence).y = function (n) {
  return n >= this.w9_1 ? this : new TakeSequence(this.v9_1, n);
};
protoOf(TakeSequence).i = function () {
  return new TakeSequence$iterator$1(this);
};
function EmptySequence() {
}
protoOf(EmptySequence).i = function () {
  return EmptyIterator_instance;
};
protoOf(EmptySequence).y = function (n) {
  return EmptySequence_instance;
};
var EmptySequence_instance;
function EmptySequence_getInstance() {
  return EmptySequence_instance;
}
function setOf_0(elements) {
  return toSet(elements);
}
function EmptySet() {
  EmptySet_instance = this;
  this.x9_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.q();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptySet).hashCode = function () {
  return 0;
};
protoOf(EmptySet).toString = function () {
  return '[]';
};
protoOf(EmptySet).l = function () {
  return 0;
};
protoOf(EmptySet).q = function () {
  return true;
};
protoOf(EmptySet).w8 = function (element) {
  return false;
};
protoOf(EmptySet).s = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.w8(tmp);
};
protoOf(EmptySet).y9 = function (elements) {
  return elements.q();
};
protoOf(EmptySet).o1 = function (elements) {
  return this.y9(elements);
};
protoOf(EmptySet).i = function () {
  return EmptyIterator_instance;
};
var EmptySet_instance;
function EmptySet_getInstance() {
  if (EmptySet_instance == null)
    new EmptySet();
  return EmptySet_instance;
}
function emptySet() {
  return EmptySet_getInstance();
}
function optimizeReadOnlySet(_this__u8e3s4) {
  switch (_this__u8e3s4.l()) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4.i().k());
    default:
      return _this__u8e3s4;
  }
}
function hashSetOf(elements) {
  return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
}
function compareValues(a, b) {
  if (a === b)
    return 0;
  if (a == null)
    return -1;
  if (b == null)
    return 1;
  return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
}
function getProgressionLastElement(start, end, step) {
  var tmp;
  if (step > 0) {
    tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
  } else if (step < 0) {
    tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
  } else {
    throw IllegalArgumentException_init_$Create$_0('Step is zero.');
  }
  return tmp;
}
function differenceModulo(a, b, c) {
  return mod(mod(a, c) - mod(b, c) | 0, c);
}
function mod(a, b) {
  var mod = a % b | 0;
  return mod >= 0 ? mod : mod + b | 0;
}
function Companion_8() {
  Companion_instance_8 = this;
  this.w_1 = new IntRange(1, 0);
}
var Companion_instance_8;
function Companion_getInstance_8() {
  if (Companion_instance_8 == null)
    new Companion_8();
  return Companion_instance_8;
}
function IntRange(start, endInclusive) {
  Companion_getInstance_8();
  IntProgression.call(this, start, endInclusive, 1);
}
protoOf(IntRange).r7 = function () {
  return this.z9_1;
};
protoOf(IntRange).s7 = function () {
  return this.aa_1;
};
protoOf(IntRange).q = function () {
  return this.z9_1 > this.aa_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.q() && other.q() || (this.z9_1 === other.z9_1 && this.aa_1 === other.aa_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.q() ? -1 : imul_0(31, this.z9_1) + this.aa_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.z9_1 + '..' + this.aa_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.ca_1 = step;
  this.da_1 = last;
  this.ea_1 = this.ca_1 > 0 ? first <= last : first >= last;
  this.fa_1 = this.ea_1 ? first : this.da_1;
}
protoOf(IntProgressionIterator).j = function () {
  return this.ea_1;
};
protoOf(IntProgressionIterator).g9 = function () {
  var value = this.fa_1;
  if (value === this.da_1) {
    if (!this.ea_1)
      throw NoSuchElementException_init_$Create$();
    this.ea_1 = false;
  } else {
    this.fa_1 = this.fa_1 + this.ca_1 | 0;
  }
  return value;
};
function Companion_9() {
}
protoOf(Companion_9).x = function (rangeStart, rangeEnd, step) {
  return new IntProgression(rangeStart, rangeEnd, step);
};
var Companion_instance_9;
function Companion_getInstance_9() {
  return Companion_instance_9;
}
function IntProgression(start, endInclusive, step) {
  if (step === 0)
    throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
  if (step === -2147483648)
    throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
  this.z9_1 = start;
  this.aa_1 = getProgressionLastElement(start, endInclusive, step);
  this.ba_1 = step;
}
protoOf(IntProgression).i = function () {
  return new IntProgressionIterator(this.z9_1, this.aa_1, this.ba_1);
};
protoOf(IntProgression).q = function () {
  return this.ba_1 > 0 ? this.z9_1 > this.aa_1 : this.z9_1 < this.aa_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.q() && other.q() || (this.z9_1 === other.z9_1 && this.aa_1 === other.aa_1 && this.ba_1 === other.ba_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.q() ? -1 : imul_0(31, imul_0(31, this.z9_1) + this.aa_1 | 0) + this.ba_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.ba_1 > 0 ? '' + this.z9_1 + '..' + this.aa_1 + ' step ' + this.ba_1 : '' + this.z9_1 + ' downTo ' + this.aa_1 + ' step ' + (-this.ba_1 | 0);
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.h(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.h(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.k6(element.b1_1);
      else {
        _this__u8e3s4.h(toString_1(element));
      }
    }
  }
}
function equals_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (_this__u8e3s4 === other)
    return true;
  if (!ignoreCase)
    return false;
  var thisUpper = uppercaseChar(_this__u8e3s4);
  var otherUpper = uppercaseChar(other);
  var tmp;
  if (thisUpper === otherUpper) {
    tmp = true;
  } else {
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$2 = toString(thisUpper).toLowerCase();
    var tmp_0 = charCodeAt(tmp$ret$2, 0);
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$6 = toString(otherUpper).toLowerCase();
    tmp = tmp_0 === charCodeAt(tmp$ret$6, 0);
  }
  return tmp;
}
function trimIndent(_this__u8e3s4) {
  return replaceIndent(_this__u8e3s4, '');
}
function replaceIndent(_this__u8e3s4, newIndent) {
  newIndent = newIndent === VOID ? '' : newIndent;
  var lines_0 = lines(_this__u8e3s4);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = lines_0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(element)) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    var tmp$ret$4 = indentWidth(item);
    destination_0.g(tmp$ret$4);
  }
  var tmp0_elvis_lhs = minOrNull(destination_0);
  var minCommonIndent = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
  var tmp2 = _this__u8e3s4.length + imul_0(newIndent.length, lines_0.l()) | 0;
  // Inline function 'kotlin.text.reindent' call
  var indentAddFunction = getIndentFunction(newIndent);
  var lastIndex = get_lastIndex_0(lines_0);
  // Inline function 'kotlin.collections.mapIndexedNotNull' call
  // Inline function 'kotlin.collections.mapIndexedNotNullTo' call
  var destination_1 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s_1 = lines_0.i();
  while (_iterator__ex2g4s_1.j()) {
    var item_0 = _iterator__ex2g4s_1.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var index_0 = checkIndexOverflow(_unary__edvuaz);
    var tmp;
    if ((index_0 === 0 || index_0 === lastIndex) && isBlank(item_0)) {
      tmp = null;
    } else {
      var tmp0_safe_receiver = drop_0(item_0, minCommonIndent);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_0 = indentAddFunction(tmp0_safe_receiver);
      }
      var tmp1_elvis_lhs = tmp_0;
      tmp = tmp1_elvis_lhs == null ? item_0 : tmp1_elvis_lhs;
    }
    var tmp0_safe_receiver_0 = tmp;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination_1.g(tmp0_safe_receiver_0);
    }
  }
  return joinTo_0(destination_1, StringBuilder_init_$Create$(tmp2), '\n').toString();
}
function indentWidth(_this__u8e3s4) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.text.indexOfFirst' call
    var inductionVariable = 0;
    var last = charSequenceLength(_this__u8e3s4) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = charSequenceGet(_this__u8e3s4, index);
        if (!isWhitespace(it)) {
          tmp$ret$1 = index;
          break $l$block;
        }
      }
       while (inductionVariable <= last);
    tmp$ret$1 = -1;
  }
  // Inline function 'kotlin.let' call
  var it_0 = tmp$ret$1;
  return it_0 === -1 ? _this__u8e3s4.length : it_0;
}
function getIndentFunction(indent) {
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(indent) === 0) {
    tmp = getIndentFunction$lambda;
  } else {
    tmp = getIndentFunction$lambda_0(indent);
  }
  return tmp;
}
function getIndentFunction$lambda(line) {
  return line;
}
function getIndentFunction$lambda_0($indent) {
  return function (line) {
    return $indent + line;
  };
}
function toIntOrNull(_this__u8e3s4) {
  return toIntOrNull_0(_this__u8e3s4, 10);
}
function numberFormatError(input) {
  throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
}
function toIntOrNull_0(_this__u8e3s4, radix) {
  checkRadix(radix);
  var length = _this__u8e3s4.length;
  if (length === 0)
    return null;
  var start;
  var isNegative;
  var limit;
  var firstChar = charCodeAt(_this__u8e3s4, 0);
  if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
    if (length === 1)
      return null;
    start = 1;
    if (firstChar === _Char___init__impl__6a9atx(45)) {
      isNegative = true;
      limit = -2147483648;
    } else if (firstChar === _Char___init__impl__6a9atx(43)) {
      isNegative = false;
      limit = -2147483647;
    } else
      return null;
  } else {
    start = 0;
    isNegative = false;
    limit = -2147483647;
  }
  var limitForMaxRadix = -59652323;
  var limitBeforeMul = limitForMaxRadix;
  var result = 0;
  var inductionVariable = start;
  if (inductionVariable < length)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
      if (digit < 0)
        return null;
      if (result < limitBeforeMul) {
        if (limitBeforeMul === limitForMaxRadix) {
          limitBeforeMul = limit / radix | 0;
          if (result < limitBeforeMul) {
            return null;
          }
        } else {
          return null;
        }
      }
      result = imul_0(result, radix);
      if (result < (limit + digit | 0))
        return null;
      result = result - digit | 0;
    }
     while (inductionVariable < length);
  return isNegative ? result : -result | 0;
}
function contains_0(_this__u8e3s4, char, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return indexOf_2(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
}
function removeSuffix(_this__u8e3s4, suffix) {
  if (endsWith_0(_this__u8e3s4, suffix)) {
    return substring(_this__u8e3s4, 0, _this__u8e3s4.length - charSequenceLength(suffix) | 0);
  }
  return _this__u8e3s4;
}
function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  if (delimiters.length === 1) {
    return split_0(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = substring_1(_this__u8e3s4, item);
    destination.g(tmp$ret$0);
  }
  return destination;
}
function lines(_this__u8e3s4) {
  return toList_0(lineSequence(_this__u8e3s4));
}
function removePrefix(_this__u8e3s4, prefix) {
  if (startsWith_0(_this__u8e3s4, prefix)) {
    return substring_0(_this__u8e3s4, charSequenceLength(prefix));
  }
  return _this__u8e3s4;
}
function contains_1(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (typeof other === 'string') {
    tmp = indexOf_1(_this__u8e3s4, other, VOID, ignoreCase) >= 0;
  } else {
    tmp = indexOf_3(_this__u8e3s4, other, 0, charSequenceLength(_this__u8e3s4), ignoreCase) >= 0;
  }
  return tmp;
}
function isBlank(_this__u8e3s4) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.text.all' call
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
      var element = charSequenceGet(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (!isWhitespace(element)) {
        tmp$ret$1 = false;
        break $l$block;
      }
    }
    tmp$ret$1 = true;
  }
  return tmp$ret$1;
}
function indexOf_1(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_3(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(string, startIndex);
  }
  return tmp;
}
function indexOf_2(_this__u8e3s4, char, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    // Inline function 'kotlin.charArrayOf' call
    var tmp$ret$0 = charArrayOf([char]);
    tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(str, startIndex);
  }
  return tmp;
}
function endsWith_0(_this__u8e3s4, suffix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (!ignoreCase) {
    tmp_0 = typeof _this__u8e3s4 === 'string';
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = typeof suffix === 'string';
  } else {
    tmp = false;
  }
  if (tmp)
    return endsWith(_this__u8e3s4, suffix);
  else {
    return regionMatchesImpl(_this__u8e3s4, charSequenceLength(_this__u8e3s4) - charSequenceLength(suffix) | 0, suffix, 0, charSequenceLength(suffix), ignoreCase);
  }
}
function trim(_this__u8e3s4) {
  // Inline function 'kotlin.text.trim' call
  var startIndex = 0;
  var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
  var startFound = false;
  $l$loop: while (startIndex <= endIndex) {
    var index = !startFound ? startIndex : endIndex;
    var p0 = charSequenceGet(_this__u8e3s4, index);
    var match = isWhitespace(p0);
    if (!startFound) {
      if (!match)
        startFound = true;
      else
        startIndex = startIndex + 1 | 0;
    } else {
      if (!match)
        break $l$loop;
      else
        endIndex = endIndex - 1 | 0;
    }
  }
  return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
}
function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
  requireNonNegativeLimit(limit);
  var currentOffset = 0;
  var nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  if (nextIndex === -1 || limit === 1) {
    return listOf(toString_1(_this__u8e3s4));
  }
  var isLimited = limit > 0;
  var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost_0(limit, 10) : 10);
  $l$loop: do {
    var tmp2 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex = nextIndex;
    var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
    result.g(tmp$ret$0);
    currentOffset = nextIndex + delimiter.length | 0;
    if (isLimited && result.l() === (limit - 1 | 0))
      break $l$loop;
    nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  }
   while (!(nextIndex === -1));
  var tmp2_0 = currentOffset;
  // Inline function 'kotlin.text.substring' call
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
  result.g(tmp$ret$1);
  return result;
}
function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  requireNonNegativeLimit(limit);
  return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimiters, ignoreCase));
}
function substring_1(_this__u8e3s4, range) {
  return toString_1(charSequenceSubSequence(_this__u8e3s4, range.r7(), range.s7() + 1 | 0));
}
function removeRange(_this__u8e3s4, startIndex, endIndex) {
  if (endIndex < startIndex)
    throw IndexOutOfBoundsException_init_$Create$_0('End index (' + endIndex + ') is less than start index (' + startIndex + ').');
  if (endIndex === startIndex)
    return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
  var sb = StringBuilder_init_$Create$(charSequenceLength(_this__u8e3s4) - (endIndex - startIndex | 0) | 0);
  // Inline function 'kotlin.text.appendRange' call
  sb.u6(_this__u8e3s4, 0, startIndex);
  // Inline function 'kotlin.text.appendRange' call
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  sb.u6(_this__u8e3s4, endIndex, endIndex_0);
  return sb;
}
function lineSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function startsWith_0(_this__u8e3s4, prefix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (!ignoreCase) {
    tmp_0 = typeof _this__u8e3s4 === 'string';
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = typeof prefix === 'string';
  } else {
    tmp = false;
  }
  if (tmp)
    return startsWith(_this__u8e3s4, prefix);
  else {
    return regionMatchesImpl(_this__u8e3s4, 0, prefix, 0, charSequenceLength(prefix), ignoreCase);
  }
}
function indexOf_3(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
  last = last === VOID ? false : last;
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost_0(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost_0(startIndex, get_lastIndex_1(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
  var tmp;
  if (typeof _this__u8e3s4 === 'string') {
    tmp = typeof other === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var inductionVariable = indices.z9_1;
    var last_0 = indices.aa_1;
    var step = indices.ba_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
          return index;
      }
       while (!(index === last_0));
  } else {
    var inductionVariable_0 = indices.z9_1;
    var last_1 = indices.aa_1;
    var step_0 = indices.ba_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
          return index_0;
      }
       while (!(index_0 === last_1));
  }
  return -1;
}
function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (!ignoreCase && chars.length === 1) {
    tmp = typeof _this__u8e3s4 === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var char = single(chars);
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.indexOf(str, startIndex);
  }
  var inductionVariable = coerceAtLeast(startIndex, 0);
  var last = get_lastIndex_1(_this__u8e3s4);
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var charAtIndex = charSequenceGet(_this__u8e3s4, index);
      var tmp$ret$4;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable_0 = 0;
        var last_0 = chars.length;
        while (inductionVariable_0 < last_0) {
          var element = chars[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals_0(element, charAtIndex, ignoreCase)) {
            tmp$ret$4 = true;
            break $l$block;
          }
        }
        tmp$ret$4 = false;
      }
      if (tmp$ret$4)
        return index;
    }
     while (!(index === last));
  return -1;
}
function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
    return false;
  }
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
        return false;
    }
     while (inductionVariable < length);
  return true;
}
function requireNonNegativeLimit(limit) {
  // Inline function 'kotlin.require' call
  if (!(limit >= 0)) {
    var message = 'Limit must be non-negative, but was ' + limit;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function calcNext_0($this) {
  if ($this.ia_1 < 0) {
    $this.ga_1 = 0;
    $this.ja_1 = null;
  } else {
    var tmp;
    var tmp_0;
    if ($this.la_1.oa_1 > 0) {
      $this.ka_1 = $this.ka_1 + 1 | 0;
      tmp_0 = $this.ka_1 >= $this.la_1.oa_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.ia_1 > charSequenceLength($this.la_1.ma_1);
    }
    if (tmp) {
      $this.ja_1 = numberRangeToNumber($this.ha_1, get_lastIndex_1($this.la_1.ma_1));
      $this.ia_1 = -1;
    } else {
      var match = $this.la_1.pa_1($this.la_1.ma_1, $this.ia_1);
      if (match == null) {
        $this.ja_1 = numberRangeToNumber($this.ha_1, get_lastIndex_1($this.la_1.ma_1));
        $this.ia_1 = -1;
      } else {
        var index = match.e9();
        var length = match.f9();
        $this.ja_1 = until($this.ha_1, index);
        $this.ha_1 = index + length | 0;
        $this.ia_1 = $this.ha_1 + (length === 0 ? 1 : 0) | 0;
      }
    }
    $this.ga_1 = 1;
  }
}
function DelimitedRangesSequence$iterator$1(this$0) {
  this.la_1 = this$0;
  this.ga_1 = -1;
  this.ha_1 = coerceIn(this$0.na_1, 0, charSequenceLength(this$0.ma_1));
  this.ia_1 = this.ha_1;
  this.ja_1 = null;
  this.ka_1 = 0;
}
protoOf(DelimitedRangesSequence$iterator$1).k = function () {
  if (this.ga_1 === -1) {
    calcNext_0(this);
  }
  if (this.ga_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.ja_1;
  var result = tmp instanceof IntRange ? tmp : THROW_CCE();
  this.ja_1 = null;
  this.ga_1 = -1;
  return result;
};
protoOf(DelimitedRangesSequence$iterator$1).j = function () {
  if (this.ga_1 === -1) {
    calcNext_0(this);
  }
  return this.ga_1 === 1;
};
function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
  this.ma_1 = input;
  this.na_1 = startIndex;
  this.oa_1 = limit;
  this.pa_1 = getNextMatch;
}
protoOf(DelimitedRangesSequence).i = function () {
  return new DelimitedRangesSequence$iterator$1(this);
};
function State() {
  this.qa_1 = 0;
  this.ra_1 = 1;
  this.sa_1 = 2;
}
var State_instance;
function State_getInstance() {
  return State_instance;
}
function LinesIterator(string) {
  this.ta_1 = string;
  this.ua_1 = 0;
  this.va_1 = 0;
  this.wa_1 = 0;
  this.xa_1 = 0;
}
protoOf(LinesIterator).j = function () {
  if (!(this.ua_1 === 0)) {
    return this.ua_1 === 1;
  }
  if (this.xa_1 < 0) {
    this.ua_1 = 2;
    return false;
  }
  var _delimiterLength = -1;
  var _delimiterStartIndex = charSequenceLength(this.ta_1);
  var inductionVariable = this.va_1;
  var last = charSequenceLength(this.ta_1);
  if (inductionVariable < last)
    $l$loop: do {
      var idx = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var c = charSequenceGet(this.ta_1, idx);
      if (c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13)) {
        _delimiterLength = c === _Char___init__impl__6a9atx(13) && (idx + 1 | 0) < charSequenceLength(this.ta_1) && charSequenceGet(this.ta_1, idx + 1 | 0) === _Char___init__impl__6a9atx(10) ? 2 : 1;
        _delimiterStartIndex = idx;
        break $l$loop;
      }
    }
     while (inductionVariable < last);
  this.ua_1 = 1;
  this.xa_1 = _delimiterLength;
  this.wa_1 = _delimiterStartIndex;
  return true;
};
protoOf(LinesIterator).k = function () {
  if (!this.j()) {
    throw NoSuchElementException_init_$Create$();
  }
  this.ua_1 = 0;
  var lastIndex = this.wa_1;
  var firstIndex = this.va_1;
  this.va_1 = this.wa_1 + this.xa_1 | 0;
  // Inline function 'kotlin.text.substring' call
  var this_0 = this.ta_1;
  return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
};
function get_lastIndex_1(_this__u8e3s4) {
  return charSequenceLength(_this__u8e3s4) - 1 | 0;
}
function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
  return function ($this$DelimitedRangesSequence, currentIndex) {
    // Inline function 'kotlin.let' call
    var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
    return it < 0 ? null : to(it, 1);
  };
}
function lineSequence$$inlined$Sequence$1($this_lineSequence) {
  this.ya_1 = $this_lineSequence;
}
protoOf(lineSequence$$inlined$Sequence$1).i = function () {
  return new LinesIterator(this.ya_1);
};
function MatchNamedGroupCollection() {
}
function UnsafeLazyImpl(initializer) {
  this.za_1 = initializer;
  this.ab_1 = UNINITIALIZED_VALUE_instance;
}
protoOf(UnsafeLazyImpl).q1 = function () {
  if (this.ab_1 === UNINITIALIZED_VALUE_instance) {
    this.ab_1 = ensureNotNull(this.za_1)();
    this.za_1 = null;
  }
  var tmp = this.ab_1;
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(UnsafeLazyImpl).bb = function () {
  return !(this.ab_1 === UNINITIALIZED_VALUE_instance);
};
protoOf(UnsafeLazyImpl).toString = function () {
  return this.bb() ? toString_0(this.q1()) : 'Lazy value not initialized yet.';
};
function UNINITIALIZED_VALUE() {
}
var UNINITIALIZED_VALUE_instance;
function UNINITIALIZED_VALUE_getInstance() {
  return UNINITIALIZED_VALUE_instance;
}
function Pair(first, second) {
  this.c9_1 = first;
  this.d9_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.c9_1) + ', ' + toString_0(this.d9_1) + ')';
};
protoOf(Pair).e9 = function () {
  return this.c9_1;
};
protoOf(Pair).f9 = function () {
  return this.d9_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.c9_1 == null ? 0 : hashCode_0(this.c9_1);
  result = imul_0(result, 31) + (this.d9_1 == null ? 0 : hashCode_0(this.d9_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.c9_1, other.c9_1))
    return false;
  if (!equals(this.d9_1, other.d9_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
var How_EXACT_instance;
var How_FORM_instance;
var How_COMPOUND_instance;
var How_SOUND_instance;
var How_entriesInitialized;
function How_initEntries() {
  if (How_entriesInitialized)
    return Unit_instance;
  How_entriesInitialized = true;
  How_EXACT_instance = new How('EXACT', 0);
  How_FORM_instance = new How('FORM', 1);
  How_COMPOUND_instance = new How('COMPOUND', 2);
  How_SOUND_instance = new How('SOUND', 3);
}
function Entry_0(key, de, ch, at, en) {
  this.cb_1 = key;
  this.db_1 = de;
  this.eb_1 = ch;
  this.fb_1 = at;
  this.gb_1 = en;
}
protoOf(Entry_0).hb = function (german, region) {
  if (!german) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_0 = this.gb_1;
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_0) > 0) {
      // Inline function 'kotlin.text.uppercase' call
      var this_1 = charCodeAt(this_0, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$4 = toString(this_1).toUpperCase();
      tmp = toString_1(tmp$ret$4) + substring_0(this_0, 1);
    } else {
      tmp = this_0;
    }
    return tmp;
  }
  // Inline function 'kotlin.text.isEmpty' call
  var this_2 = this.db_1;
  if (charSequenceLength(this_2) === 0) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_3 = this.gb_1;
    var tmp_0;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_3) > 0) {
      // Inline function 'kotlin.text.uppercase' call
      var this_4 = charCodeAt(this_3, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$11 = toString(this_4).toUpperCase();
      tmp_0 = toString_1(tmp$ret$11) + substring_0(this_3, 1);
    } else {
      tmp_0 = this_3;
    }
    return tmp_0;
  }
  switch (region.x1_1) {
    case 0:
      return replace(this.eb_1, '\xDF', 'ss');
    case 2:
      return this.fb_1;
    default:
      return this.db_1;
  }
};
function How(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Match(entry, term, score, how) {
  this.ib_1 = entry;
  this.jb_1 = term;
  this.kb_1 = score;
  this.lb_1 = how;
}
protoOf(Match).mb = function (entry, term, score, how) {
  return new Match(entry, term, score, how);
};
protoOf(Match).nb = function (entry, term, score, how, $super) {
  entry = entry === VOID ? this.ib_1 : entry;
  term = term === VOID ? this.jb_1 : term;
  score = score === VOID ? this.kb_1 : score;
  how = how === VOID ? this.lb_1 : how;
  return $super === VOID ? this.mb(entry, term, score, how) : $super.mb.call(this, entry, term, score, how);
};
protoOf(Match).toString = function () {
  return 'Match(entry=' + toString_1(this.ib_1) + ', term=' + this.jb_1 + ', score=' + this.kb_1 + ', how=' + this.lb_1.toString() + ')';
};
protoOf(Match).hashCode = function () {
  var result = hashCode_0(this.ib_1);
  result = imul_0(result, 31) + getStringHashCode(this.jb_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.kb_1) | 0;
  result = imul_0(result, 31) + this.lb_1.hashCode() | 0;
  return result;
};
protoOf(Match).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Match))
    return false;
  if (!equals(this.ib_1, other.ib_1))
    return false;
  if (!(this.jb_1 === other.jb_1))
    return false;
  if (!equals(this.kb_1, other.kb_1))
    return false;
  if (!this.lb_1.equals(other.lb_1))
    return false;
  return true;
};
function Term(text, entry, folded, sound) {
  this.ob_1 = text;
  this.pb_1 = entry;
  this.qb_1 = folded;
  this.rb_1 = sound;
}
function Near(bySound, byShape) {
  this.sb_1 = bySound;
  this.tb_1 = byShape;
}
function _get_near__daug4j($this) {
  var tmp0 = $this.xb_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('near', 1, tmp, FoodLexicon$_get_near_$ref_mneg8s(), null);
  return tmp0.q1();
}
function Learned(exact, forms, terms) {
  this.kc_1 = exact;
  this.lc_1 = forms;
  this.mc_1 = terms;
}
function fold($this, s) {
  var b = StringBuilder_init_$Create$(s.length);
  var inductionVariable = 0;
  var last = s.length;
  while (inductionVariable < last) {
    var c = charCodeAt(s, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    if (c === _Char___init__impl__6a9atx(228) || c === _Char___init__impl__6a9atx(224) || (c === _Char___init__impl__6a9atx(226) || c === _Char___init__impl__6a9atx(225)))
      b.k6(_Char___init__impl__6a9atx(97));
    else if (c === _Char___init__impl__6a9atx(246) || (c === _Char___init__impl__6a9atx(244) || c === _Char___init__impl__6a9atx(243)))
      b.k6(_Char___init__impl__6a9atx(111));
    else if (c === _Char___init__impl__6a9atx(252) || c === _Char___init__impl__6a9atx(249) || (c === _Char___init__impl__6a9atx(251) || c === _Char___init__impl__6a9atx(250)))
      b.k6(_Char___init__impl__6a9atx(117));
    else if (c === _Char___init__impl__6a9atx(233) || c === _Char___init__impl__6a9atx(232) || (c === _Char___init__impl__6a9atx(234) || c === _Char___init__impl__6a9atx(235)))
      b.k6(_Char___init__impl__6a9atx(101));
    else if (c === _Char___init__impl__6a9atx(238) || c === _Char___init__impl__6a9atx(239) || (c === _Char___init__impl__6a9atx(237) || c === _Char___init__impl__6a9atx(236)))
      b.k6(_Char___init__impl__6a9atx(105));
    else if (c === _Char___init__impl__6a9atx(231))
      b.k6(_Char___init__impl__6a9atx(99));
    else if (c === _Char___init__impl__6a9atx(241))
      b.k6(_Char___init__impl__6a9atx(110));
    else if (c !== _Char___init__impl__6a9atx(32) && (c !== _Char___init__impl__6a9atx(45) && c !== _Char___init__impl__6a9atx(39)))
      b.k6(c);
  }
  return b.toString();
}
function plain($this, s) {
  var tmp0 = replace(fold($this, s), 'cch', 'k');
  // Inline function 'kotlin.text.replace' call
  var tmp$ret$0 = $this.cc_1.l7(tmp0, 'zuk');
  var f = replace(replace(replace(replace(replace(tmp$ret$0, 'ck', 'k'), 'cc', 'k'), 'ph', 'f'), 'th', 't'), 'tz', 'z');
  // Inline function 'kotlin.text.filterIndexed' call
  // Inline function 'kotlin.text.filterIndexedTo' call
  var destination = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.text.forEachIndexed' call
  var index = 0;
  var inductionVariable = 0;
  while (inductionVariable < charSequenceLength(f)) {
    var item = charSequenceGet(f, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    if (_unary__edvuaz === 0 || !(item === charCodeAt(f, _unary__edvuaz - 1 | 0))) {
      destination.k6(item);
    }
  }
  return destination.toString();
}
function stem($this, s) {
  var tmp = split(s, charArrayOf([_Char___init__impl__6a9atx(32), _Char___init__impl__6a9atx(45)]));
  var out = joinToString_0(tmp, '', VOID, VOID, VOID, VOID, FoodLexicon$stem$lambda);
  // Inline function 'kotlin.takeIf' call
  var tmp_0;
  if (out.length >= 4) {
    tmp_0 = out;
  } else {
    tmp_0 = null;
  }
  return tmp_0;
}
function shapes($this, f) {
  var out = HashSet_init_$Create$_0(f.length + 1 | 0);
  // Inline function 'kotlin.collections.plusAssign' call
  out.g(f);
  var inductionVariable = 0;
  var last = charSequenceLength(f) - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.text.removeRange' call
      var endIndex = i + 1 | 0;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = toString_1(removeRange(isCharSequence(f) ? f : THROW_CCE(), i, endIndex));
      out.g(element);
    }
     while (inductionVariable <= last);
  return out;
}
function words($this, prefix) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = $this.gc_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (startsWith(element, prefix)) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    var list = split(removePrefix(element_0, prefix), charArrayOf([_Char___init__impl__6a9atx(32)]));
    addAll(destination_0, list);
  }
  return toHashSet(destination_0);
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.nc_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).k8 = function (a, b) {
  return this.nc_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.k8(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).g2 = function () {
  return this.nc_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.g2(), other.g2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
  return hashCode_0(this.g2());
};
function FoodLexicon$near$delegate$lambda() {
  var bySound = HashMap_init_$Create$();
  var byShape = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = FoodLexicon_getInstance().ub_1.v1().i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.component1' call
    var w = _destruct__k2r9zo.p1();
    // Inline function 'kotlin.collections.component2' call
    var e = _destruct__k2r9zo.q1();
    if (w.length >= 5) {
      var t = new Term(w, e, plain(FoodLexicon_getInstance(), w), FoodLexicon_getInstance().oc(w));
      if (t.rb_1.length >= 3) {
        // Inline function 'kotlin.collections.getOrPut' call
        var key = t.rb_1;
        var value = bySound.t1(key);
        var tmp;
        if (value == null) {
          var answer = ArrayList_init_$Create$_0(1);
          bySound.p3(key, answer);
          tmp = answer;
        } else {
          tmp = value;
        }
        // Inline function 'kotlin.collections.plusAssign' call
        tmp.g(t);
      }
      var _iterator__ex2g4s_0 = shapes(FoodLexicon_getInstance(), t.qb_1).i();
      while (_iterator__ex2g4s_0.j()) {
        var s = _iterator__ex2g4s_0.k();
        // Inline function 'kotlin.collections.getOrPut' call
        var value_0 = byShape.t1(s);
        var tmp_0;
        if (value_0 == null) {
          var answer_0 = ArrayList_init_$Create$_0(1);
          byShape.p3(s, answer_0);
          tmp_0 = answer_0;
        } else {
          tmp_0 = value_0;
        }
        // Inline function 'kotlin.collections.plusAssign' call
        tmp_0.g(t);
      }
    }
  }
  return new Near(bySound, byShape);
}
function FoodLexicon$_get_near_$ref_mneg8s() {
  return function (p0) {
    return _get_near__daug4j(p0);
  };
}
function FoodLexicon$similar$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.kb_1;
  var tmp$ret$1 = a.kb_1;
  return compareValues(tmp, tmp$ret$1);
}
function FoodLexicon$stem$lambda(w) {
  var f = fold(FoodLexicon_getInstance(), w);
  var _iterator__ex2g4s = FoodLexicon_getInstance().dc_1.i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var e = _iterator__ex2g4s.k();
    if (endsWith(f, e) && (f.length - e.length | 0) >= 4) {
      f = removeSuffix(f, e);
      break $l$loop;
    }
  }
  return f;
}
function How_EXACT_getInstance() {
  How_initEntries();
  return How_EXACT_instance;
}
function How_FORM_getInstance() {
  How_initEntries();
  return How_FORM_instance;
}
function How_COMPOUND_getInstance() {
  How_initEntries();
  return How_COMPOUND_instance;
}
function How_SOUND_getInstance() {
  How_initEntries();
  return How_SOUND_instance;
}
function FoodLexicon() {
  FoodLexicon_instance = this;
  this.ub_1 = HashMap_init_$Create$();
  this.vb_1 = HashMap_init_$Create$();
  this.wb_1 = HashMap_init_$Create$();
  var tmp = this;
  tmp.xb_1 = lazy(FoodLexicon$near$delegate$lambda);
  this.zb_1 = new Learned(emptyMap(), emptyMap(), emptyList());
  this.ac_1 = Regex_init_$Create$("[\\p{L}\\d][\\p{L}\\d'&-]*");
  this.bc_1 = Regex_init_$Create$('\\s+');
  this.cc_1 = Regex_init_$Create$('zuch(?=in|et)');
  this.dc_1 = listOf_0(['ern', 'en', 'er', 'es', 'e', 'n', 's']);
  this.ec_1 = setOf_0(['bio', 'frisch', 'voll', 'vollkorn', 'mager', 'halbfett', 'tief', 'bauern', 'alp', 'berg', 'land', 'dosen', 'b\xFCchsen', 'glas', 'natur', 'mini', 'baby', 'cherry', 'wein', 'sommer', 'winter', 'koch', 'back', 'tisch', 'tafel', 'reib', 'streich', 'schmelz', 'gew\xFCrz', 'kr\xE4uter', 'premium', 'budget', 'fertig', 'instant', 'haus', 'speise', 'roh', 'schnitt', 'suppen', 'salat', 'grill', 'brat', 'wald', 'wild', 'garten', 'lager', 'fr\xFCh', 'rot', 'weiss', 'gelb', 'gr\xFCn', 'schwarz', 'kinder', 'riesen', 'party', 'familien']);
  this.fc_1 = setOf_0(['kreis', 'preis', 'umkreis', 'hilfe', 'zeit', 'maschine', 'topf', 'pfanne', 'messer', 'glas', 'dose', 'packung', 'salat', 'suppe', 'kuchen', 'auflauf', 'eintopf', 'torte', 'pfefferm\xFChle', 'm\xFChle', 'sch\xE4ler', 'presse', 'schale', 'schrank', 'beutel', 'wasser', 'beweis', 'hinweis', 'verweis', 'ausweis', 'leiter', 'feuer', 'steuer', 'teuer', 'mauer', 'bauer', 'dauer']);
  var tmp_0 = this;
  // Inline function 'kotlin.collections.filterNot' call
  var tmp0 = lines(resource('everyday'));
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (!startsWith(element, '#')) {
      destination.g(element);
    }
  }
  tmp_0.gc_1 = destination;
  var tmp_1 = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = this.gc_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = tmp0_0.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    if (!contains_1(element_0, ': ')) {
      destination_0.g(element_0);
    }
  }
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = destination_0.i();
  while (_iterator__ex2g4s_1.j()) {
    var element_1 = _iterator__ex2g4s_1.k();
    var list = split(element_1, charArrayOf([_Char___init__impl__6a9atx(32)]));
    addAll(destination_1, list);
  }
  tmp_1.hc_1 = toHashSet(destination_1);
  this.ic_1 = words(this, 'de: ');
  this.jc_1 = words(this, 'en: ');
  var list_0 = ArrayList_init_$Create$();
  var byName = HashMap_init_$Create$();
  var _iterator__ex2g4s_2 = Pantry_getInstance().tc().i();
  while (_iterator__ex2g4s_2.j()) {
    var i = _iterator__ex2g4s_2.k();
    var tmp0_elvis_lhs = i.yc_1;
    // Inline function 'kotlin.takeIf' call
    var this_0 = tmp0_elvis_lhs == null ? RecipeBook_getInstance().cd(i.uc_1) : tmp0_elvis_lhs;
    var tmp_2;
    if (!(this_0 === '-')) {
      tmp_2 = this_0;
    } else {
      tmp_2 = null;
    }
    var key = tmp_2;
    // Inline function 'kotlin.collections.getOrPut' call
    var key_0 = this.dd(i.uc_1);
    var value = byName.t1(key_0);
    var tmp_3;
    if (value == null) {
      // Inline function 'kotlin.also' call
      var this_1 = new Entry_0(key, i.uc_1, i.vc_1, i.wc_1, i.xc_1);
      // Inline function 'kotlin.collections.plusAssign' call
      list_0.g(this_1);
      var answer = this_1;
      byName.p3(key_0, answer);
      tmp_3 = answer;
    } else {
      tmp_3 = value;
    }
    var e = tmp_3;
    var _iterator__ex2g4s_3 = listOf_0([i.uc_1, i.vc_1, i.wc_1, i.xc_1]).i();
    while (_iterator__ex2g4s_3.j()) {
      var n = _iterator__ex2g4s_3.k();
      putIfAbsent(this.ub_1, this.dd(n), e);
    }
  }
  var romance = ArrayList_init_$Create$();
  // Inline function 'kotlin.let' call
  var _iterator__ex2g4s_4 = lines(resource('lexicon')).i();
  $l$loop: while (_iterator__ex2g4s_4.j()) {
    var line = _iterator__ex2g4s_4.k();
    if (startsWith(line, '#') || isBlank(line))
      continue $l$loop;
    var f = split(line, charArrayOf([_Char___init__impl__6a9atx(124)]));
    // Inline function 'kotlin.collections.component1' call
    var key_1 = f.p(0);
    // Inline function 'kotlin.collections.component2' call
    var de = f.p(1);
    // Inline function 'kotlin.collections.component3' call
    var ch = f.p(2);
    // Inline function 'kotlin.collections.component4' call
    var en = f.p(3);
    var tmp_4;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(de) === 0) {
      tmp_4 = null;
    } else {
      tmp_4 = byName.t1(this.dd(de));
    }
    var tmp0_elvis_lhs_0 = tmp_4;
    var tmp_5;
    if (tmp0_elvis_lhs_0 == null) {
      // Inline function 'kotlin.takeIf' call
      var this_2 = this.ub_1.t1(this.dd(en));
      var tmp_6;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(de) === 0) {
        tmp_6 = this_2;
      } else {
        tmp_6 = null;
      }
      tmp_5 = tmp_6;
    } else {
      tmp_5 = tmp0_elvis_lhs_0;
    }
    var known = tmp_5;
    var tmp_7;
    if (known == null) {
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_8;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(ch) === 0) {
        tmp_8 = de;
      } else {
        tmp_8 = ch;
      }
      var tmp$ret$26 = tmp_8;
      // Inline function 'kotlin.also' call
      var this_3 = new Entry_0(key_1, de, tmp$ret$26, de, en);
      // Inline function 'kotlin.collections.plusAssign' call
      list_0.g(this_3);
      var tmp_9 = FoodLexicon_getInstance();
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_10;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(de) === 0) {
        tmp_10 = en;
      } else {
        tmp_10 = de;
      }
      var tmp$ret$30 = tmp_10;
      // Inline function 'kotlin.collections.set' call
      var key_2 = tmp_9.dd(tmp$ret$30);
      byName.p3(key_2, this_3);
      tmp_7 = this_3;
    } else {
      tmp_7 = known;
    }
    var e_0 = tmp_7;
    var _iterator__ex2g4s_5 = plus(plus(listOf_0([de, ch, en]), split(f.p(4), charArrayOf([_Char___init__impl__6a9atx(44)]))), split(f.p(5), charArrayOf([_Char___init__impl__6a9atx(44)]))).i();
    while (_iterator__ex2g4s_5.j()) {
      var w = _iterator__ex2g4s_5.k();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(w)) {
        putIfAbsent(this.ub_1, this.dd(w), e_0);
      }
    }
    var _iterator__ex2g4s_6 = split(f.p(6), charArrayOf([_Char___init__impl__6a9atx(44)])).i();
    while (_iterator__ex2g4s_6.j()) {
      var w_0 = _iterator__ex2g4s_6.k();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(w_0)) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_2 = to(this.dd(w_0), e_0);
        romance.g(element_2);
      }
    }
  }
  var _iterator__ex2g4s_7 = romance.i();
  while (_iterator__ex2g4s_7.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_7.k();
    var w_1 = _destruct__k2r9zo.e9();
    var e_1 = _destruct__k2r9zo.f9();
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_4 = this.ub_1;
    if (!(isInterface(this_4, KtMap) ? this_4 : THROW_CCE()).r1(w_1)) {
      putIfAbsent(this.vb_1, w_1, e_1);
    }
  }
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_8 = this.ub_1.v1().i();
  while (_iterator__ex2g4s_8.j()) {
    var _destruct__k2r9zo_0 = _iterator__ex2g4s_8.k();
    // Inline function 'kotlin.collections.component1' call
    var w_2 = _destruct__k2r9zo_0.p1();
    // Inline function 'kotlin.collections.component2' call
    var e_2 = _destruct__k2r9zo_0.q1();
    var tmp1_safe_receiver = stem(this, w_2);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      putIfAbsent(this.wb_1, tmp1_safe_receiver, e_2);
    }
  }
  this.yb_1 = list_0;
}
protoOf(FoodLexicon).ed = function (name) {
  // Inline function 'kotlin.let' call
  var it = this.dd(name);
  var tmp0_elvis_lhs = FoodLexicon_getInstance().ub_1.t1(it);
  var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? FoodLexicon_getInstance().zb_1.kc_1.t1(it) : tmp0_elvis_lhs;
  return tmp1_elvis_lhs == null ? FoodLexicon_getInstance().vb_1.t1(it) : tmp1_elvis_lhs;
};
protoOf(FoodLexicon).fd = function (name, german) {
  var n = this.dd(name);
  if (n.length < 2)
    return null;
  if (german === true && this.ic_1.s(n) || (german === false && this.jc_1.s(n)))
    return null;
  var tmp0_elvis_lhs = this.ub_1.t1(n);
  var tmp1_safe_receiver = tmp0_elvis_lhs == null ? this.zb_1.kc_1.t1(n) : tmp0_elvis_lhs;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return new Match(tmp1_safe_receiver, n, 1.0, How_EXACT_getInstance());
  }
  if (this.hc_1.s(n))
    return null;
  var tmp2_safe_receiver = stem(this, n);
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var tmp0_elvis_lhs_0 = FoodLexicon_getInstance().wb_1.t1(tmp2_safe_receiver);
    var tmp1_safe_receiver_0 = tmp0_elvis_lhs_0 == null ? FoodLexicon_getInstance().zb_1.lc_1.t1(tmp2_safe_receiver) : tmp0_elvis_lhs_0;
    var tmp;
    if (tmp1_safe_receiver_0 == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      return new Match(tmp1_safe_receiver_0, n, 0.95, How_FORM_getInstance());
    }
  }
  return null;
};
protoOf(FoodLexicon).gd = function (name, german, $super) {
  german = german === VOID ? null : german;
  return $super === VOID ? this.fd(name, german) : $super.fd.call(this, name, german);
};
protoOf(FoodLexicon).hd = function (word) {
  var n = this.dd(word);
  if (n.length < 7 || contains_0(n, _Char___init__impl__6a9atx(32)) || this.hc_1.s(n))
    return null;
  var inductionVariable = 3;
  var last = n.length - 4 | 0;
  if (inductionVariable <= last)
    $l$loop: do {
      var cut = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tail = substring_0(n, cut);
      if (this.fc_1.s(tail))
        return null;
      var tmp0_elvis_lhs = this.ub_1.t1(tail);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        var tmp1_safe_receiver = stem(this, tail);
        var tmp_0;
        if (tmp1_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.takeIf' call
          var tmp_1;
          if (tmp1_safe_receiver.length >= 4) {
            tmp_1 = tmp1_safe_receiver;
          } else {
            tmp_1 = null;
          }
          tmp_0 = tmp_1;
        }
        var tmp2_safe_receiver = tmp_0;
        var tmp_2;
        if (tmp2_safe_receiver == null) {
          tmp_2 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_2 = FoodLexicon_getInstance().wb_1.t1(tmp2_safe_receiver);
        }
        tmp = tmp_2;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var tmp3_elvis_lhs = tmp;
      var tmp_3;
      if (tmp3_elvis_lhs == null) {
        continue $l$loop;
      } else {
        tmp_3 = tmp3_elvis_lhs;
      }
      var e = tmp_3;
      if (tail.length < 4)
        return null;
      var head = removeSuffix(substring(n, 0, cut), '-');
      var tmp_4;
      var tmp_5;
      var tmp_6;
      var tmp0 = this.ec_1;
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_7;
        if (isInterface(tmp0, Collection)) {
          tmp_7 = tmp0.q();
        } else {
          tmp_7 = false;
        }
        if (tmp_7) {
          tmp$ret$4 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.i();
        while (_iterator__ex2g4s.j()) {
          var element = _iterator__ex2g4s.k();
          if (head === element) {
            tmp$ret$4 = true;
            break $l$block_0;
          }
        }
        tmp$ret$4 = false;
      }
      if (tmp$ret$4) {
        tmp_6 = true;
      } else {
        tmp_6 = !(this.gd(head) == null);
      }
      if (tmp_6) {
        tmp_5 = true;
      } else {
        tmp_5 = !(this.gd(removeSuffix(head, 'n')) == null);
      }
      if (tmp_5) {
        tmp_4 = true;
      } else {
        tmp_4 = !(this.gd(removeSuffix(head, 's')) == null);
      }
      var known = tmp_4;
      return known ? new Match(e, n, 0.9, How_COMPOUND_getInstance()) : tail.length >= 6 ? new Match(e, n, 0.8, How_COMPOUND_getInstance()) : null;
    }
     while (!(cut === last));
  return null;
};
protoOf(FoodLexicon).id = function (word, max) {
  var n = this.dd(word);
  if (n.length < 5 || this.hc_1.s(n))
    return emptyList();
  var f = plain(this, n);
  var snd = this.oc(n);
  var pool = LinkedHashSet_init_$Create$();
  var tmp0_safe_receiver = _get_near__daug4j(this).sb_1.t1(snd);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    pool.r(tmp0_safe_receiver);
  }
  var _iterator__ex2g4s = shapes(this, f).i();
  while (_iterator__ex2g4s.j()) {
    var s = _iterator__ex2g4s.k();
    var tmp1_safe_receiver = _get_near__daug4j(this).tb_1.t1(s);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      pool.r(tmp1_safe_receiver);
    }
  }
  // Inline function 'kotlin.collections.plusAssign' call
  var elements = this.zb_1.mc_1;
  addAll(pool, elements);
  var best = HashMap_init_$Create$();
  var _iterator__ex2g4s_0 = pool.i();
  $l$loop_0: while (_iterator__ex2g4s_0.j()) {
    var t = _iterator__ex2g4s_0.k();
    if (abs_0(t.qb_1.length - f.length | 0) > 2)
      continue $l$loop_0;
    var d = this.jd(f, t.qb_1);
    var tmp0 = f.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = t.qb_1.length;
    var len = Math.min(tmp0, b);
    var same = t.rb_1 === snd && snd.length >= 3;
    var allowed = (len >= 9 ? 2 : len >= 6 ? 1 : 0) + (same && len >= 5 ? 1 : 0) | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    if (d > Math.min(allowed, 2))
      continue $l$loop_0;
    var tmp = d * 1.1;
    var tmp0_0 = f.length;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_0 = t.qb_1.length;
    var s_0 = 1.0 - tmp / Math.max(tmp0_0, b_0);
    if (same)
      s_0 = s_0 + 0.08;
    if (!(charCodeAt(f, 0) === charCodeAt(t.qb_1, 0))) {
      var tmp_0 = s_0;
      var tmp_1;
      var tmp_2 = firstOrNull_0(this.oc(n));
      var tmp_3 = tmp_2 == null ? null : new Char(tmp_2);
      var tmp_4 = firstOrNull_0(t.rb_1);
      if (equals(tmp_3, tmp_4 == null ? null : new Char(tmp_4))) {
        tmp_1 = 0.04;
      } else {
        tmp_1 = 0.12;
      }
      s_0 = tmp_0 - tmp_1;
    }
    s_0 = coerceAtMost(s_0, 0.93);
    var old = best.t1(t.pb_1);
    if (old == null || old.kb_1 < s_0) {
      var tmp2 = t.pb_1;
      // Inline function 'kotlin.collections.set' call
      var value = new Match(t.pb_1, t.ob_1, s_0, How_SOUND_getInstance());
      best.p3(tmp2, value);
    }
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_0 = best.u1();
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_5 = FoodLexicon$similar$lambda;
  var tmp$ret$9 = new sam$kotlin_Comparator$0_0(tmp_5);
  var tmp$ret$10 = sortedWith(this_0, tmp$ret$9);
  return take(tmp$ret$10, max);
};
protoOf(FoodLexicon).kd = function (word, max, $super) {
  max = max === VOID ? 3 : max;
  return $super === VOID ? this.id(word, max) : $super.id.call(this, word, max);
};
protoOf(FoodLexicon).dd = function (s) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = s.toLowerCase();
  var tmp0 = replace_0(replace(tmp$ret$1, '\xDF', 'ss'), _Char___init__impl__6a9atx(8217), _Char___init__impl__6a9atx(39));
  // Inline function 'kotlin.text.replace' call
  // Inline function 'kotlin.text.trim' call
  var this_0 = this.bc_1.l7(tmp0, ' ');
  return toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
};
protoOf(FoodLexicon).ld = function (word, german) {
  // Inline function 'kotlin.let' call
  var it = this.dd(word);
  return FoodLexicon_getInstance().hc_1.s(it) || (german ? FoodLexicon_getInstance().ic_1 : FoodLexicon_getInstance().jc_1).s(it);
};
protoOf(FoodLexicon).jd = function (a, b) {
  var tmp = 0;
  var tmp_0 = a.length + 1 | 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_1 = Array(tmp_0);
  while (tmp < tmp_0) {
    tmp_1[tmp] = new Int32Array(b.length + 1 | 0);
    tmp = tmp + 1 | 0;
  }
  var d = tmp_1;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      d[i][0] = i;
    }
     while (!(i === last));
  var inductionVariable_0 = 0;
  var last_0 = b.length;
  if (inductionVariable_0 <= last_0)
    do {
      var j = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      d[0][j] = j;
    }
     while (!(j === last_0));
  var inductionVariable_1 = 1;
  var last_1 = a.length;
  if (inductionVariable_1 <= last_1)
    do {
      var i_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var inductionVariable_2 = 1;
      var last_2 = b.length;
      if (inductionVariable_2 <= last_2)
        do {
          var j_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var tmp0 = d[i_0 - 1 | 0][j_0] + 1 | 0;
          var tmp2 = d[i_0][j_0 - 1 | 0] + 1 | 0;
          // Inline function 'kotlin.comparisons.minOf' call
          var c = d[i_0 - 1 | 0][j_0 - 1 | 0] + (charCodeAt(a, i_0 - 1 | 0) === charCodeAt(b, j_0 - 1 | 0) ? 0 : 1) | 0;
          var v = Math.min(tmp0, tmp2, c);
          if (i_0 > 1 && j_0 > 1 && charCodeAt(a, i_0 - 1 | 0) === charCodeAt(b, j_0 - 2 | 0) && charCodeAt(a, i_0 - 2 | 0) === charCodeAt(b, j_0 - 1 | 0)) {
            var tmp0_0 = v;
            // Inline function 'kotlin.comparisons.minOf' call
            var b_0 = d[i_0 - 2 | 0][j_0 - 2 | 0] + 1 | 0;
            v = Math.min(tmp0_0, b_0);
          }
          d[i_0][j_0] = v;
        }
         while (!(j_0 === last_2));
    }
     while (!(i_0 === last_1));
  return d[a.length][b.length];
};
protoOf(FoodLexicon).oc = function (word) {
  // Inline function 'kotlin.text.filter' call
  var tmp0 = plain(this, word);
  // Inline function 'kotlin.text.filterTo' call
  var destination = StringBuilder_init_$Create$_0();
  var inductionVariable = 0;
  var last = charSequenceLength(tmp0);
  if (inductionVariable < last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = charSequenceGet(tmp0, index);
      if (_Char___init__impl__6a9atx(97) <= element ? element <= _Char___init__impl__6a9atx(122) : false) {
        destination.k6(element);
      }
    }
     while (inductionVariable < last);
  var s = destination.toString();
  var out = StringBuilder_init_$Create$_0();
  var inductionVariable_0 = 0;
  var last_0 = charSequenceLength(s) - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var c = charCodeAt(s, i);
      var next = getOrNull_0(s, i + 1 | 0);
      var prev = getOrNull_0(s, i - 1 | 0);
      var tmp;
      if (c === _Char___init__impl__6a9atx(97) || (c === _Char___init__impl__6a9atx(101) || c === _Char___init__impl__6a9atx(105)) || (c === _Char___init__impl__6a9atx(106) || c === _Char___init__impl__6a9atx(111) || (c === _Char___init__impl__6a9atx(117) || c === _Char___init__impl__6a9atx(121)))) {
        tmp = '0';
      } else if (c === _Char___init__impl__6a9atx(104)) {
        tmp = '';
      } else if (c === _Char___init__impl__6a9atx(98)) {
        tmp = '1';
      } else if (c === _Char___init__impl__6a9atx(112)) {
        var tmp_0;
        var tmp_1 = next;
        if (equals(tmp_1 == null ? null : new Char(tmp_1), new Char(_Char___init__impl__6a9atx(104)))) {
          tmp_0 = '3';
        } else {
          tmp_0 = '1';
        }
        tmp = tmp_0;
      } else if (c === _Char___init__impl__6a9atx(100) || c === _Char___init__impl__6a9atx(116)) {
        var tmp_2;
        var tmp_3;
        var tmp_4;
        var tmp_5 = next;
        if (equals(tmp_5 == null ? null : new Char(tmp_5), new Char(_Char___init__impl__6a9atx(99)))) {
          tmp_4 = true;
        } else {
          var tmp_6 = next;
          tmp_4 = equals(tmp_6 == null ? null : new Char(tmp_6), new Char(_Char___init__impl__6a9atx(115)));
        }
        if (tmp_4) {
          tmp_3 = true;
        } else {
          var tmp_7 = next;
          tmp_3 = equals(tmp_7 == null ? null : new Char(tmp_7), new Char(_Char___init__impl__6a9atx(122)));
        }
        if (tmp_3) {
          tmp_2 = '8';
        } else {
          tmp_2 = '2';
        }
        tmp = tmp_2;
      } else if (c === _Char___init__impl__6a9atx(102) || (c === _Char___init__impl__6a9atx(118) || c === _Char___init__impl__6a9atx(119))) {
        tmp = '3';
      } else if (c === _Char___init__impl__6a9atx(103) || (c === _Char___init__impl__6a9atx(107) || c === _Char___init__impl__6a9atx(113))) {
        tmp = '4';
      } else if (c === _Char___init__impl__6a9atx(99)) {
        var tmp_8;
        if (i === 0) {
          var tmp_9;
          var tmp_10;
          var tmp_11 = next;
          if (!((tmp_11 == null ? null : new Char(tmp_11)) == null)) {
            tmp_10 = contains_0('ahkloqrux', next);
          } else {
            tmp_10 = false;
          }
          if (tmp_10) {
            tmp_9 = '4';
          } else {
            tmp_9 = '8';
          }
          tmp_8 = tmp_9;
        } else {
          var tmp_12;
          var tmp_13 = prev;
          if (equals(tmp_13 == null ? null : new Char(tmp_13), new Char(_Char___init__impl__6a9atx(115)))) {
            tmp_12 = true;
          } else {
            var tmp_14 = prev;
            tmp_12 = equals(tmp_14 == null ? null : new Char(tmp_14), new Char(_Char___init__impl__6a9atx(122)));
          }
          if (tmp_12) {
            tmp_8 = '8';
          } else {
            var tmp_15;
            var tmp_16 = next;
            if (!((tmp_16 == null ? null : new Char(tmp_16)) == null)) {
              tmp_15 = contains_0('ahkoqux', next);
            } else {
              tmp_15 = false;
            }
            if (tmp_15) {
              tmp_8 = '4';
            } else {
              tmp_8 = '8';
            }
          }
        }
        tmp = tmp_8;
      } else if (c === _Char___init__impl__6a9atx(120)) {
        var tmp_17;
        var tmp_18;
        var tmp_19;
        var tmp_20 = prev;
        if (equals(tmp_20 == null ? null : new Char(tmp_20), new Char(_Char___init__impl__6a9atx(99)))) {
          tmp_19 = true;
        } else {
          var tmp_21 = prev;
          tmp_19 = equals(tmp_21 == null ? null : new Char(tmp_21), new Char(_Char___init__impl__6a9atx(107)));
        }
        if (tmp_19) {
          tmp_18 = true;
        } else {
          var tmp_22 = prev;
          tmp_18 = equals(tmp_22 == null ? null : new Char(tmp_22), new Char(_Char___init__impl__6a9atx(113)));
        }
        if (tmp_18) {
          tmp_17 = '8';
        } else {
          tmp_17 = '48';
        }
        tmp = tmp_17;
      } else if (c === _Char___init__impl__6a9atx(108)) {
        tmp = '5';
      } else if (c === _Char___init__impl__6a9atx(109) || c === _Char___init__impl__6a9atx(110)) {
        tmp = '6';
      } else if (c === _Char___init__impl__6a9atx(114)) {
        tmp = '7';
      } else if (c === _Char___init__impl__6a9atx(115) || c === _Char___init__impl__6a9atx(122)) {
        tmp = '8';
      } else {
        tmp = '';
      }
      var code = tmp;
      var inductionVariable_1 = 0;
      var last_2 = code.length;
      while (inductionVariable_1 < last_2) {
        var k = charCodeAt(code, inductionVariable_1);
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var tmp_23;
        // Inline function 'kotlin.text.isEmpty' call
        if (charSequenceLength(out) === 0) {
          tmp_23 = true;
        } else {
          tmp_23 = !(last_1(out) === k);
        }
        if (tmp_23) {
          out.k6(k);
        }
      }
    }
     while (inductionVariable_0 <= last_0);
  // Inline function 'kotlin.text.filterIndexed' call
  var tmp0_0 = out.toString();
  // Inline function 'kotlin.text.filterIndexedTo' call
  var destination_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.text.forEachIndexed' call
  var index_0 = 0;
  var inductionVariable_2 = 0;
  while (inductionVariable_2 < charSequenceLength(tmp0_0)) {
    var item = charSequenceGet(tmp0_0, inductionVariable_2);
    inductionVariable_2 = inductionVariable_2 + 1 | 0;
    var _unary__edvuaz = index_0;
    index_0 = _unary__edvuaz + 1 | 0;
    if (_unary__edvuaz === 0 || !(item === _Char___init__impl__6a9atx(48))) {
      destination_0.k6(item);
    }
  }
  return destination_0.toString();
};
var FoodLexicon_instance;
function FoodLexicon_getInstance() {
  if (FoodLexicon_instance == null)
    new FoodLexicon();
  return FoodLexicon_instance;
}
var Kind_AMOUNT_instance;
var Kind_WORD_instance;
var Kind_NEGATION_instance;
var Kind_GONE_instance;
var Kind_BUY_instance;
var Kind_TALK_instance;
var Kind_CORRECTION_instance;
var Kind_POINTING_instance;
var Kind_BREAK_instance;
var Kind_LINK_instance;
var Kind_CHATTER_instance;
var Kind_entriesInitialized;
function Kind_initEntries() {
  if (Kind_entriesInitialized)
    return Unit_instance;
  Kind_entriesInitialized = true;
  Kind_AMOUNT_instance = new Kind('AMOUNT', 0);
  Kind_WORD_instance = new Kind('WORD', 1);
  Kind_NEGATION_instance = new Kind('NEGATION', 2);
  Kind_GONE_instance = new Kind('GONE', 3);
  Kind_BUY_instance = new Kind('BUY', 4);
  Kind_TALK_instance = new Kind('TALK', 5);
  Kind_CORRECTION_instance = new Kind('CORRECTION', 6);
  Kind_POINTING_instance = new Kind('POINTING', 7);
  Kind_BREAK_instance = new Kind('BREAK', 8);
  Kind_LINK_instance = new Kind('LINK', 9);
  Kind_CHATTER_instance = new Kind('CHATTER', 10);
}
var State_HAVE_instance;
var State_GONE_instance;
var State_BUY_instance;
var State_TALK_instance;
var State_entriesInitialized;
function State_initEntries() {
  if (State_entriesInitialized)
    return Unit_instance;
  State_entriesInitialized = true;
  State_HAVE_instance = new State_0('HAVE', 0);
  State_GONE_instance = new State_0('GONE', 1);
  State_BUY_instance = new State_0('BUY', 2);
  State_TALK_instance = new State_0('TALK', 3);
}
function Kind(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Mark(kind, text, amount) {
  amount = amount === VOID ? '' : amount;
  this.md_1 = kind;
  this.nd_1 = text;
  this.od_1 = amount;
}
protoOf(Mark).toString = function () {
  return 'Mark(kind=' + this.md_1.toString() + ', text=' + this.nd_1 + ', amount=' + this.od_1 + ')';
};
protoOf(Mark).hashCode = function () {
  var result = this.md_1.hashCode();
  result = imul_0(result, 31) + getStringHashCode(this.nd_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.od_1) | 0;
  return result;
};
protoOf(Mark).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Mark))
    return false;
  if (!this.md_1.equals(other.md_1))
    return false;
  if (!(this.nd_1 === other.nd_1))
    return false;
  if (!(this.od_1 === other.od_1))
    return false;
  return true;
};
function State_0(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Heard(item, score, state) {
  this.pd_1 = item;
  this.qd_1 = score;
  this.rd_1 = state;
}
protoOf(Heard).sd = function () {
  return this.rd_1.equals(State_HAVE_getInstance());
};
protoOf(Heard).td = function (item, score, state) {
  return new Heard(item, score, state);
};
protoOf(Heard).ud = function (item, score, state, $super) {
  item = item === VOID ? this.pd_1 : item;
  score = score === VOID ? this.qd_1 : score;
  state = state === VOID ? this.rd_1 : state;
  return $super === VOID ? this.td(item, score, state) : $super.td.call(this, item, score, state);
};
protoOf(Heard).toString = function () {
  return 'Heard(item=' + this.pd_1.toString() + ', score=' + this.qd_1 + ', state=' + this.rd_1.toString() + ')';
};
protoOf(Heard).hashCode = function () {
  var result = this.pd_1.hashCode();
  result = imul_0(result, 31) + getNumberHashCode(this.qd_1) | 0;
  result = imul_0(result, 31) + this.rd_1.hashCode() | 0;
  return result;
};
protoOf(Heard).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Heard))
    return false;
  if (!this.pd_1.equals(other.pd_1))
    return false;
  if (!equals(this.qd_1, other.qd_1))
    return false;
  if (!this.rd_1.equals(other.rd_1))
    return false;
  return true;
};
function Reading(have, gone, buy) {
  have = have === VOID ? emptyList() : have;
  gone = gone === VOID ? emptyList() : gone;
  buy = buy === VOID ? emptyList() : buy;
  this.vd_1 = have;
  this.wd_1 = gone;
  this.xd_1 = buy;
}
protoOf(Reading).toString = function () {
  return 'Reading(have=' + toString_1(this.vd_1) + ', gone=' + toString_1(this.wd_1) + ', buy=' + toString_1(this.xd_1) + ')';
};
protoOf(Reading).hashCode = function () {
  var result = hashCode_0(this.vd_1);
  result = imul_0(result, 31) + hashCode_0(this.wd_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.xd_1) | 0;
  return result;
};
protoOf(Reading).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Reading))
    return false;
  if (!equals(this.vd_1, other.vd_1))
    return false;
  if (!equals(this.wd_1, other.wd_1))
    return false;
  if (!equals(this.xd_1, other.xd_1))
    return false;
  return true;
};
function reallyGone($this, t, i) {
  var next = getOrNull(t, i + 1 | 0);
  var ends = next == null || contains_1('.,;:!?', next) || $this.oe_1.s(next) || $this.ne_1.s(next);
  var tmp;
  switch (t.p(i)) {
    case 'alle':
    case 'weg':
    case 'leer':
    case 'empty':
      var tmp_0;
      if (ends && !contains(setOf_0(['fast', 'bald', 'halb', 'nicht', 'almost', 'nearly', 'not']), getOrNull(t, i - 1 | 0))) {
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = i - 3 | 0;
        var tmp$ret$0 = Math.max(0, b);
        var tmp0 = t.n1(tmp$ret$0, i);
        var tmp$ret$1;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_1;
          if (isInterface(tmp0, Collection)) {
            tmp_1 = tmp0.q();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$1 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.i();
          while (_iterator__ex2g4s.j()) {
            var element = _iterator__ex2g4s.k();
            if (FoodListener_getInstance().zd_1.s(element)) {
              tmp$ret$1 = true;
              break $l$block_0;
            }
          }
          tmp$ret$1 = false;
        }
        tmp_0 = tmp$ret$1;
      } else {
        tmp_0 = false;
      }

      tmp = tmp_0;
      break;
    case 'nicht':
      tmp = ends || next === 'da';
      break;
    default:
      tmp = true;
      break;
  }
  return tmp;
}
function amountAt($this, t, i, german) {
  var j = i;
  var n = null;
  var article = $this.ce_1.s(t.p(i));
  if (article) {
    j = j + 1 | 0;
  }
  var half = getOrNull(t, j);
  if (!(half == null) && $this.de_1.s(half)) {
    n = 0.5;
    j = j + 1 | 0;
    if (contains($this.ce_1, getOrNull(t, j))) {
      j = j + 1 | 0;
    }
  } else if (half === 'anderthalb' || half === 'eineinhalb') {
    n = 1.5;
    j = j + 1 | 0;
  } else if (half === 'viertel' || half === 'quarter') {
    n = 0.25;
    j = j + 1 | 0;
  } else if (half === 'dreiviertel') {
    n = 0.75;
    j = j + 1 | 0;
  } else if (half === 'dutzend' || half === 'dozen')
    return to('12', (j + 1 | 0) - i | 0);
  else if (half === 'paar' || half === 'couple' || half === 'few')
    return null;
  else if (!article && !(half == null)) {
    var tmp0_safe_receiver = number($this, half);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      n = tmp0_safe_receiver;
      j = j + 1 | 0;
    }
  }
  if (n == null && article)
    n = 1.0;
  var tmp1_elvis_lhs = n;
  var tmp;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp1_elvis_lhs;
  }
  var v = tmp;
  if (getOrNull(t, j) === 'dutzend' || getOrNull(t, j) === 'dozen')
    return to(fmt($this, v * 12, german), (j + 1 | 0) - i | 0);
  if (getOrNull(t, j) === 'einhalb') {
    v = v + 0.5;
    j = j + 1 | 0;
  }
  while (contains($this.ge_1, getOrNull(t, j)) && !($this.fe_1.t1(getOrNull(t, j + 1 | 0)) == null)) {
    j = j + 1 | 0;
  }
  var unit = $this.fe_1.t1(getOrNull(t, j));
  if (!(unit == null)) {
    // Inline function 'kotlin.text.trim' call
    var this_0 = fmt($this, v, german) + ' ' + unit;
    var tmp$ret$2 = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    return to(tmp$ret$2, (j + 1 | 0) - i | 0);
  }
  if (article && n === 1.0)
    return null;
  if (n === 0.5 && !article && !$this.de_1.s(t.p(i)))
    return null;
  return to(fmt($this, v, german), j - i | 0);
}
function number($this, w) {
  if (w.length > 6)
    return null;
  var tmp0_safe_receiver = toDoubleOrNull(replace_0(w, _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(46)));
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.takeIf' call
    var tmp;
    if (tmp0_safe_receiver > 0) {
      tmp = tmp0_safe_receiver;
    } else {
      tmp = null;
    }
    return tmp;
  }
  var f = split(w, charArrayOf([_Char___init__impl__6a9atx(47)]));
  if (f.l() === 2) {
    var tmp1_elvis_lhs = toDoubleOrNull(f.p(0));
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var tmp_1 = tmp_0;
    var tmp2_safe_receiver = toDoubleOrNull(f.p(1));
    var tmp_2;
    if (tmp2_safe_receiver == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_3;
      if (tmp2_safe_receiver > 0) {
        tmp_3 = tmp2_safe_receiver;
      } else {
        tmp_3 = null;
      }
      tmp_2 = tmp_3;
    }
    var tmp3_elvis_lhs = tmp_2;
    var tmp_4;
    if (tmp3_elvis_lhs == null) {
      return null;
    } else {
      tmp_4 = tmp3_elvis_lhs;
    }
    return tmp_1 / tmp_4;
  }
  var tmp4_safe_receiver = $this.ee_1.t1(w);
  return tmp4_safe_receiver == null ? null : tmp4_safe_receiver;
}
function fmt($this, v, german) {
  var tmp;
  if (v === Math_instance.ue(v)) {
    tmp = numberToLong(v).toString();
  } else {
    // Inline function 'kotlin.Long.div' call
    var this_0 = Math_instance.te(v * 100);
    // Inline function 'kotlin.let' call
    var it = (toNumber(this_0) / 100.0).toString();
    tmp = german ? replace_0(it, _Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(44)) : it;
  }
  return tmp;
}
function Found(match, name, amount, from, to, state) {
  this.ve_1 = match;
  this.we_1 = name;
  this.xe_1 = amount;
  this.ye_1 = from;
  this.ze_1 = to;
  this.af_1 = state;
}
function nameOf($this, m, german, region) {
  var tmp;
  if (m.lb_1.equals(How_COMPOUND_getInstance())) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_0 = m.jb_1;
    var tmp_0;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_0) > 0) {
      // Inline function 'kotlin.text.uppercase' call
      var this_1 = charCodeAt(this_0, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$4 = toString(this_1).toUpperCase();
      tmp_0 = toString_1(tmp$ret$4) + substring_0(this_0, 1);
    } else {
      tmp_0 = this_0;
    }
    tmp = tmp_0;
  } else {
    tmp = m.ib_1.hb(german, region);
  }
  return tmp;
}
function matchAt($this, marks, i, german, listing, afterAmount) {
  var n = 0;
  while (n < 4 && (i + n | 0) < marks.l() && (marks.p(i + n | 0).md_1.equals(Kind_WORD_getInstance()) || (n > 0 && setOf_0([Kind_CHATTER_getInstance(), Kind_LINK_getInstance()]).s(marks.p(i + n | 0).md_1)))) {
    n = n + 1 | 0;
  }
  var inductionVariable = n;
  if (1 <= inductionVariable)
    $l$loop: do {
      var len = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      if (!marks.p((i + len | 0) - 1 | 0).md_1.equals(Kind_WORD_getInstance()))
        continue $l$loop;
      var tmp = marks.n1(i, i + len | 0);
      var name = joinToString_0(tmp, ' ', VOID, VOID, VOID, VOID, FoodListener$matchAt$lambda);
      var tmp0_safe_receiver = FoodLexicon_getInstance().fd(name, german);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        return to(tmp0_safe_receiver, len);
      }
      if (len === 2) {
        var tmp1_safe_receiver = FoodLexicon_getInstance().fd(replace(name, ' ', ''), german);
        var tmp_0;
        if (tmp1_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.takeIf' call
          var tmp_1;
          if (tmp1_safe_receiver.lb_1.equals(How_EXACT_getInstance())) {
            tmp_1 = tmp1_safe_receiver;
          } else {
            tmp_1 = null;
          }
          tmp_0 = tmp_1;
        }
        var tmp2_safe_receiver = tmp_0;
        if (tmp2_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          return to(tmp2_safe_receiver, len);
        }
      }
    }
     while (1 <= inductionVariable);
  var w = marks.p(i).nd_1;
  if (FoodLexicon_getInstance().ld(w, german))
    return null;
  var tmp3_safe_receiver = FoodLexicon_getInstance().hd(w);
  if (tmp3_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return to(tmp3_safe_receiver.nb(VOID, VOID, tmp3_safe_receiver.kb_1 + (afterAmount ? 0.07 : 0.0)), 1);
  }
  if (!listing && !afterAmount)
    return null;
  var near = FoodLexicon_getInstance().kd(w);
  var tmp4_elvis_lhs = firstOrNull(near);
  var tmp_2;
  if (tmp4_elvis_lhs == null) {
    return null;
  } else {
    tmp_2 = tmp4_elvis_lhs;
  }
  var best = tmp_2;
  var tmp0 = drop(near, 1);
  var tmp$ret$6;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!(element.ib_1.cb_1 == best.ib_1.cb_1)) {
        tmp$ret$6 = element;
        break $l$block;
      }
    }
    tmp$ret$6 = null;
  }
  var rival = tmp$ret$6;
  if (!(rival == null) && best.kb_1 - rival.kb_1 < 0.05)
    return null;
  var score = best.kb_1 + (afterAmount ? 0.04 : 0.0);
  var tmp_3;
  if (score >= 0.86) {
    // Inline function 'kotlin.comparisons.minOf' call
    var tmp$ret$7 = Math.min(score, 0.94);
    tmp_3 = to(best.nb(VOID, VOID, tmp$ret$7), 1);
  } else {
    tmp_3 = null;
  }
  return tmp_3;
}
function foodAhead($this, marks, from, german) {
  var inductionVariable = from;
  var last = marks.l();
  if (inductionVariable < last)
    do {
      var j = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      switch (marks.p(j).md_1.x1_1) {
        case 1:
          if (!FoodLexicon_getInstance().ld(marks.p(j).nd_1, german))
            return true;
          break;
        case 10:
          break;
        default:
          return false;
      }
    }
     while (inductionVariable < last);
  return false;
}
function lastBreak($this, marks, before) {
  var tmp0 = downTo(before - 1 | 0, 0);
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.z9_1;
    var last = tmp0.aa_1;
    var step = tmp0.ba_1;
    if (step > 0 && inductionVariable <= last || (step < 0 && last <= inductionVariable))
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        var it = element;
        if (marks.p(it).md_1.equals(Kind_BREAK_getInstance()) && !contains_1(',', marks.p(it).nd_1)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
       while (!(element === last));
    tmp$ret$1 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$1;
  return tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs;
}
function plural($this, marks, from, to, m) {
  var tmp;
  if (setOf_0(['fehlen', 'nicht', 'nicht mehr']).s(m.nd_1)) {
    tmp = true;
  } else {
    var tmp0 = marks.n1(from, to);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.q();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (setOf_0(['sind', 'are', 'were', 'waren']).s(element.nd_1)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    tmp = tmp$ret$0;
  }
  return tmp;
}
function linked($this, marks, clause) {
  var out = ArrayList_init_$Create$();
  var next = null;
  var _iterator__ex2g4s = asReversed(clause).i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var f = _iterator__ex2g4s.k();
    var n = next;
    var tmp;
    if (!(n == null)) {
      var tmp0 = marks.n1(f.ze_1, n.ye_1);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = tmp0.i();
        while (_iterator__ex2g4s_0.j()) {
          var element = _iterator__ex2g4s_0.k();
          if (!element.md_1.equals(Kind_LINK_getInstance()) && !(element.nd_1 === ',') && !FoodListener_getInstance().pe_1.s(element.nd_1)) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    if (tmp)
      break $l$loop;
    // Inline function 'kotlin.collections.plusAssign' call
    out.g(f);
    next = f;
  }
  return out;
}
function set($this, s) {
  return toHashSet(split(s, charArrayOf([_Char___init__impl__6a9atx(32)])));
}
function _get_ENGLISH_UNITS__c2zodt($this) {
  return set($this, 'can cans tin tins pack packs packet packets packages package bag bags jar jars bottle bottles bunch bunches box boxes carton cartons slice slices clove cloves head heads stick sticks handful cup cups tub tubs bar bars loaf loaves');
}
function sam$kotlin_Comparator$0_1(function_0) {
  this.bf_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).k8 = function (a, b) {
  return this.bf_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.k8(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).g2 = function () {
  return this.bf_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.g2(), other.g2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
  return hashCode_0(this.g2());
};
function sort$names(sure, s) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = sure.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.rd_1.equals(s)) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    var tmp$ret$3 = item.pd_1.cf_1;
    destination_0.g(tmp$ret$3);
  }
  return destination_0;
}
function UNITS$_anonymous_$u_6qn61j($units, short, words) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = split(words, charArrayOf([_Char___init__impl__6a9atx(32)])).i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.set' call
    $units.p3(element, short);
  }
  return Unit_instance;
}
function FoodListener$mark$lambda(it) {
  return it.q1();
}
function FoodListener$matchAt$lambda(it) {
  return it.nd_1;
}
function FoodListener$PHRASES$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.c9_1.l();
  var tmp$ret$1 = a.c9_1.l();
  return compareValues(tmp, tmp$ret$1);
}
function Kind_AMOUNT_getInstance() {
  Kind_initEntries();
  return Kind_AMOUNT_instance;
}
function Kind_WORD_getInstance() {
  Kind_initEntries();
  return Kind_WORD_instance;
}
function Kind_NEGATION_getInstance() {
  Kind_initEntries();
  return Kind_NEGATION_instance;
}
function Kind_GONE_getInstance() {
  Kind_initEntries();
  return Kind_GONE_instance;
}
function Kind_BUY_getInstance() {
  Kind_initEntries();
  return Kind_BUY_instance;
}
function Kind_TALK_getInstance() {
  Kind_initEntries();
  return Kind_TALK_instance;
}
function Kind_CORRECTION_getInstance() {
  Kind_initEntries();
  return Kind_CORRECTION_instance;
}
function Kind_POINTING_getInstance() {
  Kind_initEntries();
  return Kind_POINTING_instance;
}
function Kind_BREAK_getInstance() {
  Kind_initEntries();
  return Kind_BREAK_instance;
}
function Kind_LINK_getInstance() {
  Kind_initEntries();
  return Kind_LINK_instance;
}
function Kind_CHATTER_getInstance() {
  Kind_initEntries();
  return Kind_CHATTER_instance;
}
function State_HAVE_getInstance() {
  State_initEntries();
  return State_HAVE_instance;
}
function State_GONE_getInstance() {
  State_initEntries();
  return State_GONE_instance;
}
function State_BUY_getInstance() {
  State_initEntries();
  return State_BUY_instance;
}
function State_TALK_getInstance() {
  State_initEntries();
  return State_TALK_instance;
}
function FoodListener() {
  FoodListener_instance = this;
  this.yd_1 = 0.86;
  this.zd_1 = setOf_0(['ist', 'sind', 'isch', 'si', "sind's", 'is', 'are', 'war', 'waren']);
  this.ae_1 = Regex_init_$Create$("\\d+/\\d+|\\d+(?:[.,]\\d+)?|[\\p{L}][\\p{L}\\d'&-]*|[,.;:!?]");
  this.be_1 = Regex_init_$Create$('\\s+[\u2013\u2014]\\s+|\\n');
  this.ce_1 = set(this, 'ein eine einen einem einer eines e en es a an one');
  this.de_1 = set(this, 'halb halbe halber halbes halben half');
  this.ee_1 = mapOf([to('zwei', 2), to('zwo', 2), to('zw\xF6i', 2), to('zw\xF6u', 2), to('drei', 3), to('dr\xFC', 3), to('dr\xFC\xFC', 3), to('vier', 4), to('vieri', 4), to('f\xFCnf', 5), to('f\xFCf', 5), to('sechs', 6), to('s\xE4chs', 6), to('sieben', 7), to('sibe', 7), to('acht', 8), to('neun', 9), to('n\xFCn', 9), to('zehn', 10), to('z\xE4h', 10), to('elf', 11), to('zw\xF6lf', 12), to('two', 2), to('three', 3), to('four', 4), to('five', 5), to('six', 6), to('seven', 7), to('eight', 8), to('nine', 9), to('ten', 10), to('twelve', 12), to('beide', 2), to('both', 2)]);
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = HashMap_init_$Create$();
  UNITS$_anonymous_$u_6qn61j(this_0, 'g', 'g gr gramm gram grams');
  UNITS$_anonymous_$u_6qn61j(this_0, 'kg', 'kg kilo kilos kilogramm kilogram kilograms');
  UNITS$_anonymous_$u_6qn61j(this_0, 'ml', 'ml milliliter millilitres milliliters');
  UNITS$_anonymous_$u_6qn61j(this_0, 'dl', 'dl deziliter dezi');
  UNITS$_anonymous_$u_6qn61j(this_0, 'cl', 'cl zentiliter');
  UNITS$_anonymous_$u_6qn61j(this_0, 'l', 'l liter litre litres liters');
  UNITS$_anonymous_$u_6qn61j(this_0, 'oz', 'oz ounce ounces');
  UNITS$_anonymous_$u_6qn61j(this_0, 'lb', 'lb lbs pound pounds');
  UNITS$_anonymous_$u_6qn61j(this_0, '', 'st\xFCck st\xFCcke stk st\xFCck(e) pieces piece pcs mal');
  var _iterator__ex2g4s = split('dose dosen b\xFCchse b\xFCchsen packung packungen p\xE4ckchen p\xE4ckli packet pack beutel sack s\xE4ckli t\xFCte t\xFCten becher glas gl\xE4ser flasche flaschen bund b\xFCschel b\xFCndel schachtel kiste netz schale schalen tube tuben tafel tafeln w\xFCrfel scheibe scheiben zehe zehen kopf k\xF6pfe stange stangen knolle knollen prise prisen handvoll tasse tassen riegel rolle rollen laib laibe can cans tin tins packs packets packages package bag bags jar jars bottle bottles bunch bunches box boxes carton cartons slice slices clove cloves head heads stick sticks handful cup cups tub tubs bar bars loaf loaves', charArrayOf([_Char___init__impl__6a9atx(32)])).i();
  while (_iterator__ex2g4s.j()) {
    var w = _iterator__ex2g4s.k();
    var tmp_0;
    if (_get_ENGLISH_UNITS__c2zodt(FoodListener_getInstance()).s(w) || w === 'handvoll') {
      tmp_0 = w;
    } else {
      // Inline function 'kotlin.text.replaceFirstChar' call
      var tmp_1;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(w) > 0) {
        // Inline function 'kotlin.text.uppercase' call
        var this_1 = charCodeAt(w, 0);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var tmp$ret$4 = toString(this_1).toUpperCase();
        tmp_1 = toString_1(tmp$ret$4) + substring_0(w, 1);
      } else {
        tmp_1 = w;
      }
      tmp_0 = tmp_1;
    }
    // Inline function 'kotlin.collections.set' call
    var value = tmp_0;
    this_0.p3(w, value);
  }
  var _iterator__ex2g4s_0 = listOf_0([to('essl\xF6ffel', 'EL'), to('teel\xF6ffel', 'TL'), to('el', 'EL'), to('tl', 'TL'), to('tbsp', 'tbsp'), to('tsp', 'tsp'), to('tablespoon', 'tbsp'), to('tablespoons', 'tbsp'), to('teaspoon', 'tsp'), to('teaspoons', 'tsp'), to('pfund', 'Pfund')]).i();
  while (_iterator__ex2g4s_0.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_0.k();
    var w_0 = _destruct__k2r9zo.e9();
    var short = _destruct__k2r9zo.f9();
    // Inline function 'kotlin.collections.set' call
    this_0.p3(w_0, short);
  }
  tmp.fe_1 = this_0;
  this.ge_1 = set(this, 'grosse grosser grosses grossen kleine kleiner kleines kleinen ganze ganzer ganzes ganzen volle voller volles vollen gute guter gutes guten offene offenes offener angebrochene angebrochenes angebrochener large small big whole full open');
  this.he_1 = set(this, 'kein keine keinen keiner keinem keis keini weder no without ohne');
  this.ie_1 = set(this, 'leer alle ausgegangen aufgebraucht verbraucht verschimmelt abgelaufen schimmlig fehlt fehlen f\xE4hle f\xE4hlt weg nicht empty gone expired mouldy moldy missing');
  this.je_1 = set(this, 'fehlt fehlen f\xE4hle f\xE4hlt missing');
  this.ke_1 = set(this, 'gestern gegessen m\xF6chte m\xF6chten will wollen w\xF6tt h\xE4tte h\xE4tten lust rezept mag magst m\xF6gen liebe schmeckt schmecken schmeckte yesterday ate eaten want wants wish recipe craving taste tastes');
  this.le_1 = set(this, 'brauche brauchen bruche kaufen einkaufen besorgen need buy');
  this.me_1 = set(this, 'nein quatsch falsch korrektur sorry \xE4xg\xFCsi nope wait');
  this.ne_1 = set(this, 'aber sondern daf\xFCr jedoch but however though');
  this.oe_1 = set(this, 'und oder sowie plus noch auch and or also');
  this.pe_1 = set(this, 'der die das den dem des the a an ein eine einen mein meine my d s');
  this.qe_1 = minus(set(this, 'ich du er sie es wir ihr man mir mich uns i we you they he she it me us habe hab haben hat hatte ha hei hesch h\xE4nd have has had got get ive ist sind war waren sein gibt da dort hier is are was were there here am im in auf vom von zum zur zu mit bei bi of on at to from with for der die das den dem des dieser diese dieses the this that these those a an ein eine einen einem einer d s e etwas bisschen wenig viel viele einige mehrere paar ganz sehr so nur schon wohl ja jo mal halt eben gerade jetzt dann also \xE4hm \xE4h hm \xF6h uh um well some any few lots lot couple just still frische frischer frisches frischen frisch grosse grosser grosses grossen kleine kleiner kleines kleinen reife reifen reifer fresh large small big ripe opened no \xF6ppis chli chlii bitzeli es en mini my mein meine meinen unser unsere au\xDFerdem ausserdem zus\xE4tzlich k\xFChlschrank keller schrank vorratsschrank gefrierfach fridge freezer cupboard pantry'), this.he_1);
  this.re_1 = Regex_init_$Create$("\\b(ich hab|wir haben|hab|habe|haben|ha|h\xE4nd|es gibt|da ist|da sind|hier ist|hier sind|i have|we have|i've got|we've got|there is|there are|got|k\xFChlschrank|keller|vorrat|schrank|fridge|freezer|pantry|cupboard)\\b");
  var tmp_2 = this;
  // Inline function 'kotlin.collections.map' call
  var this_2 = listOf_0([to('das hier', Kind_POINTING_getInstance()), to('das da', Kind_POINTING_getInstance()), to('die hier', Kind_POINTING_getInstance()), to('die da', Kind_POINTING_getInstance()), to('der hier', Kind_POINTING_getInstance()), to('davon', Kind_POINTING_getInstance()), to('hiervon', Kind_POINTING_getInstance()), to('dieses da', Kind_POINTING_getInstance()), to('diese da', Kind_POINTING_getInstance()), to('of these', Kind_POINTING_getInstance()), to('of those', Kind_POINTING_getInstance()), to('of this', Kind_POINTING_getInstance()), to('this one', Kind_POINTING_getInstance()), to('these ones', Kind_POINTING_getInstance()), to('that one', Kind_POINTING_getInstance()), to('keine mehr', Kind_GONE_getInstance()), to('keinen mehr', Kind_GONE_getInstance()), to('kein mehr', Kind_GONE_getInstance()), to('keins mehr', Kind_GONE_getInstance()), to('nicht mehr', Kind_GONE_getInstance()), to('ging aus', Kind_GONE_getInstance()), to('geht aus', Kind_GONE_getInstance()), to('run out of', Kind_NEGATION_getInstance()), to('ran out of', Kind_NEGATION_getInstance()), to('out of', Kind_NEGATION_getInstance()), to('all gone', Kind_GONE_getInstance()), to('used up', Kind_GONE_getInstance()), to('is out', Kind_GONE_getInstance()), to("don't have any", Kind_NEGATION_getInstance()), to("don't have", Kind_NEGATION_getInstance()), to('do not have', Kind_NEGATION_getInstance()), to("haven't got", Kind_NEGATION_getInstance()), to('have no', Kind_NEGATION_getInstance()), to('nicht vergessen', Kind_CHATTER_getInstance()), to('nicht nur', Kind_CHATTER_getInstance()), to('nicht so viel', Kind_CHATTER_getInstance()), to('alle beide', Kind_CHATTER_getInstance()), to('ich meine', Kind_CORRECTION_getInstance()), to('ich meinte', Kind_CORRECTION_getInstance()), to('besser gesagt', Kind_CORRECTION_getInstance()), to('i mean', Kind_CORRECTION_getInstance()), to('i meant', Kind_CORRECTION_getInstance()), to('oder nein', Kind_CORRECTION_getInstance()), to('ach nein', Kind_CORRECTION_getInstance()), to('no wait', Kind_CORRECTION_getInstance()), to('oh no', Kind_CORRECTION_getInstance()), to('\xE4 nei', Kind_CORRECTION_getInstance()), to('nei', Kind_CORRECTION_getInstance())]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_1 = this_2.i();
  while (_iterator__ex2g4s_1.j()) {
    var item = _iterator__ex2g4s_1.k();
    var p = item.e9();
    var k = item.f9();
    var tmp$ret$10 = to(split(p, charArrayOf([_Char___init__impl__6a9atx(32)])), k);
    destination.g(tmp$ret$10);
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_3 = FoodListener$PHRASES$lambda;
  var tmp$ret$13 = new sam$kotlin_Comparator$0_1(tmp_3);
  tmp_2.se_1 = sortedWith(destination, tmp$ret$13);
}
protoOf(FoodListener).ff = function (sentence, german) {
  var tmp = SpokenNumbers_getInstance();
  // Inline function 'kotlin.text.replace' call
  var tmp$ret$0 = Regex_init_$Create$('(\\d)\\s*(?=(?:g|kg|ml|dl|cl|l)\\b)').l7(sentence, '$1 ');
  var tmp0 = tmp.jf(tmp$ret$0);
  // Inline function 'kotlin.text.replace' call
  var text = this.be_1.l7(tmp0, ' , ');
  var tmp_0 = this.ae_1.k7(FoodLexicon_getInstance().dd(text));
  var t = toList_0(map(tmp_0, FoodListener$mark$lambda));
  var out = ArrayList_init_$Create$();
  var i = 0;
  $l$loop_0: while (i < t.l()) {
    var w = t.p(i);
    var tmp0_0 = this.se_1;
    var tmp$ret$5;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0_0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        var words = element.e9();
        var tmp_1;
        if ((i + words.l() | 0) <= t.l()) {
          var tmp0_1 = get_indices(words);
          var tmp$ret$2;
          $l$block_0: {
            // Inline function 'kotlin.collections.all' call
            var tmp_2;
            if (isInterface(tmp0_1, Collection)) {
              tmp_2 = tmp0_1.q();
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              tmp$ret$2 = true;
              break $l$block_0;
            }
            var inductionVariable = tmp0_1.z9_1;
            var last = tmp0_1.aa_1;
            if (inductionVariable <= last)
              do {
                var element_0 = inductionVariable;
                inductionVariable = inductionVariable + 1 | 0;
                var it = element_0;
                if (!(t.p(i + it | 0) === words.p(it))) {
                  tmp$ret$2 = false;
                  break $l$block_0;
                }
              }
               while (!(element_0 === last));
            tmp$ret$2 = true;
          }
          tmp_1 = tmp$ret$2;
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$5 = element;
          break $l$block_1;
        }
      }
      tmp$ret$5 = null;
    }
    var phrase = tmp$ret$5;
    if (!(phrase == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = new Mark(phrase.d9_1, joinToString_0(phrase.c9_1, ' '));
      out.g(element_1);
      i = i + phrase.c9_1.l() | 0;
      continue $l$loop_0;
    }
    var amount = amountAt(this, t, i, german);
    if (!(amount == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_2 = new Mark(Kind_AMOUNT_getInstance(), joinToString_0(t.n1(i, i + amount.d9_1 | 0), ' '), amount.c9_1);
      out.g(element_2);
      i = i + amount.d9_1 | 0;
      continue $l$loop_0;
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var element_3 = new Mark(contains_1(',.;:!?', w) ? Kind_BREAK_getInstance() : this.ne_1.s(w) ? Kind_BREAK_getInstance() : this.he_1.s(w) && !(german && w === 'no') ? Kind_NEGATION_getInstance() : this.ie_1.s(w) ? reallyGone(this, t, i) ? Kind_GONE_getInstance() : Kind_CHATTER_getInstance() : this.ke_1.s(w) ? Kind_TALK_getInstance() : this.le_1.s(w) ? Kind_BUY_getInstance() : this.me_1.s(w) ? Kind_CORRECTION_getInstance() : this.oe_1.s(w) ? Kind_LINK_getInstance() : this.qe_1.s(w) ? Kind_CHATTER_getInstance() : Kind_WORD_getInstance(), w);
    out.g(element_3);
    i = i + 1 | 0;
  }
  return out;
};
protoOf(FoodListener).kf = function (sentence, german, region) {
  var marks = this.ff(sentence, german);
  var tmp;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp_0;
    if (isInterface(marks, Collection)) {
      tmp_0 = marks.q();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = marks.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (element.md_1.equals(Kind_AMOUNT_getInstance())) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  if (tmp$ret$0) {
    tmp = true;
  } else {
    tmp = this.re_1.h7(FoodLexicon_getInstance().dd(sentence));
  }
  var listing = tmp;
  var found = ArrayList_init_$Create$();
  var amount = null;
  var negated = null;
  var corrected = false;
  var i = 0;
  $l$loop: while (i < marks.l()) {
    var m = marks.p(i);
    switch (m.md_1.x1_1) {
      case 0:
        var last = lastOrNull(found);
        var nextFood = foodAhead(this, marks, i + 1 | 0, german);
        if (corrected && !(last == null) && !nextFood) {
          last.xe_1 = m.od_1;
          corrected = false;
        } else {
          var tmp_1;
          var tmp_2;
          if (!nextFood && !(last == null)) {
            // Inline function 'kotlin.text.isEmpty' call
            var this_0 = last.xe_1;
            tmp_2 = charSequenceLength(this_0) === 0;
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            var tmp0 = marks.n1(last.ze_1, i);
            var tmp$ret$3;
            $l$block_2: {
              // Inline function 'kotlin.collections.all' call
              var tmp_3;
              if (isInterface(tmp0, Collection)) {
                tmp_3 = tmp0.q();
              } else {
                tmp_3 = false;
              }
              if (tmp_3) {
                tmp$ret$3 = true;
                break $l$block_2;
              }
              var _iterator__ex2g4s_0 = tmp0.i();
              while (_iterator__ex2g4s_0.j()) {
                var element_0 = _iterator__ex2g4s_0.k();
                if (!(element_0.md_1.equals(Kind_CHATTER_getInstance()) || element_0.md_1.equals(Kind_BREAK_getInstance()))) {
                  tmp$ret$3 = false;
                  break $l$block_2;
                }
              }
              tmp$ret$3 = true;
            }
            tmp_1 = tmp$ret$3;
          } else {
            tmp_1 = false;
          }
          if (tmp_1)
            last.xe_1 = m.od_1;
          else {
            amount = m;
          }
        }

        var tmp_4;
        // Inline function 'kotlin.text.isNotEmpty' call

        var this_1 = m.od_1;
        if (charSequenceLength(this_1) > 0) {
          tmp_4 = nextFood;
        } else {
          tmp_4 = false;
        }

        if (tmp_4)
          negated = null;
        break;
      case 2:
        if (!equals(negated, State_TALK_getInstance()))
          negated = m.nd_1 === 'ohne' || m.nd_1 === 'without' ? State_TALK_getInstance() : State_GONE_getInstance();
        break;
      case 5:
        negated = State_TALK_getInstance();
        // Inline function 'kotlin.collections.filter' call

        // Inline function 'kotlin.collections.filterTo' call

        var destination = ArrayList_init_$Create$();
        var _iterator__ex2g4s_1 = found.i();
        while (_iterator__ex2g4s_1.j()) {
          var element_1 = _iterator__ex2g4s_1.k();
          var tmp_5;
          if (element_1.ye_1 >= lastBreak(FoodListener_getInstance(), marks, i)) {
            // Inline function 'kotlin.text.isEmpty' call
            var this_2 = element_1.xe_1;
            tmp_5 = charSequenceLength(this_2) === 0;
          } else {
            tmp_5 = false;
          }
          if (tmp_5) {
            destination.g(element_1);
          }
        }

        // Inline function 'kotlin.collections.forEach' call

        var _iterator__ex2g4s_2 = destination.i();
        while (_iterator__ex2g4s_2.j()) {
          var element_2 = _iterator__ex2g4s_2.k();
          element_2.af_1 = State_TALK_getInstance();
        }

        break;
      case 6:
        // Inline function 'kotlin.collections.isNotEmpty' call

        corrected = !found.q();
        break;
      case 8:
        negated = null;
        amount = null;
        break;
      case 3:
      case 4:
        var now = m.md_1.equals(Kind_BUY_getInstance()) ? State_BUY_getInstance() : State_GONE_getInstance();
        // Inline function 'kotlin.collections.filter' call

        // Inline function 'kotlin.collections.filterTo' call

        var destination_0 = ArrayList_init_$Create$();
        var _iterator__ex2g4s_3 = found.i();
        while (_iterator__ex2g4s_3.j()) {
          var element_3 = _iterator__ex2g4s_3.k();
          if (element_3.ye_1 >= lastBreak(FoodListener_getInstance(), marks, i)) {
            destination_0.g(element_3);
          }
        }

        var clause = destination_0;
        var adjacent = lastOrNull(clause);
        var tmp_6;
        if (!(adjacent == null)) {
          var tmp0_0 = marks.n1(adjacent.ze_1, i);
          var tmp$ret$16;
          $l$block_4: {
            // Inline function 'kotlin.collections.none' call
            var tmp_7;
            if (isInterface(tmp0_0, Collection)) {
              tmp_7 = tmp0_0.q();
            } else {
              tmp_7 = false;
            }
            if (tmp_7) {
              tmp$ret$16 = true;
              break $l$block_4;
            }
            var _iterator__ex2g4s_4 = tmp0_0.i();
            while (_iterator__ex2g4s_4.j()) {
              var element_4 = _iterator__ex2g4s_4.k();
              if (element_4.md_1.equals(Kind_AMOUNT_getInstance())) {
                tmp$ret$16 = false;
                break $l$block_4;
              }
            }
            tmp$ret$16 = true;
          }
          tmp_6 = tmp$ret$16;
        } else {
          tmp_6 = false;
        }

        if (tmp_6) {
          adjacent.af_1 = now;
          if (plural(this, marks, adjacent.ze_1, i, m)) {
            // Inline function 'kotlin.collections.forEach' call
            var _iterator__ex2g4s_5 = linked(this, marks, clause).i();
            while (_iterator__ex2g4s_5.j()) {
              var element_5 = _iterator__ex2g4s_5.k();
              element_5.af_1 = now;
            }
          }
        } else {
          if (m.md_1.equals(Kind_BUY_getInstance()) || this.je_1.s(m.nd_1))
            negated = now;
        }

        break;
      case 1:
        var hit = matchAt(this, marks, i, german, listing, !(amount == null));
        if (!(hit == null)) {
          var match = hit.e9();
          var len = hit.f9();
          if (corrected) {
            removeLastOrNull(found);
            corrected = false;
          }
          var tmp_8 = nameOf(this, match, german, region);
          var tmp1_safe_receiver = amount;
          var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.od_1;
          var tmp_9 = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
          var tmp_10 = i;
          var tmp_11 = i + len | 0;
          var tmp3_elvis_lhs = negated;
          // Inline function 'kotlin.collections.plusAssign' call
          var element_6 = new Found(match, tmp_8, tmp_9, tmp_10, tmp_11, tmp3_elvis_lhs == null ? State_HAVE_getInstance() : tmp3_elvis_lhs);
          found.g(element_6);
          amount = null;
          i = i + len | 0;
          continue $l$loop;
        }

        var a = amount;
        var tmp_12;
        var tmp_13;
        var tmp_14;
        if (!(a == null) && negated == null) {
          var tmp0_1 = a.od_1;
          var tmp$ret$22;
          $l$block_5: {
            // Inline function 'kotlin.text.any' call
            var inductionVariable = 0;
            while (inductionVariable < charSequenceLength(tmp0_1)) {
              var element_7 = charSequenceGet(tmp0_1, inductionVariable);
              inductionVariable = inductionVariable + 1 | 0;
              if (isLetter(element_7)) {
                tmp$ret$22 = true;
                break $l$block_5;
              }
            }
            tmp$ret$22 = false;
          }
          tmp_14 = tmp$ret$22;
        } else {
          tmp_14 = false;
        }

        if (tmp_14) {
          tmp_13 = !FoodLexicon_getInstance().ld(m.nd_1, german);
        } else {
          tmp_13 = false;
        }

        if (tmp_13) {
          tmp_12 = m.nd_1.length >= 4;
        } else {
          tmp_12 = false;
        }

        if (tmp_12) {
          // Inline function 'kotlin.text.replaceFirstChar' call
          var this_3 = m.nd_1;
          var tmp_15;
          // Inline function 'kotlin.text.isNotEmpty' call
          if (charSequenceLength(this_3) > 0) {
            // Inline function 'kotlin.text.uppercase' call
            var this_4 = charCodeAt(this_3, 0);
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$27 = toString(this_4).toUpperCase();
            tmp_15 = toString_1(tmp$ret$27) + substring_0(this_3, 1);
          } else {
            tmp_15 = this_3;
          }
          var tmp$ret$28 = tmp_15;
          // Inline function 'kotlin.collections.plusAssign' call
          var element_8 = new Found(null, tmp$ret$28, a.od_1, i, i + 1 | 0, State_HAVE_getInstance());
          found.g(element_8);
          amount = null;
        }

        break;
      case 7:
      case 9:
      case 10:
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    i = i + 1 | 0;
  }
  var out = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_6 = found.i();
  while (_iterator__ex2g4s_6.j()) {
    var f = _iterator__ex2g4s_6.k();
    var tmp_16 = new Ingredient(f.we_1, f.xe_1);
    var tmp4_safe_receiver = f.ve_1;
    var tmp5_elvis_lhs = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.kb_1;
    var h = new Heard(tmp_16, tmp5_elvis_lhs == null ? 0.86 : tmp5_elvis_lhs, f.af_1);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$31 = f.we_1.toLowerCase();
    var old = out.t1(tmp$ret$31);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp2 = f.we_1.toLowerCase();
    var tmp_17;
    var tmp_18;
    var tmp_19;
    if (!(old == null)) {
      // Inline function 'kotlin.text.isEmpty' call
      var this_5 = h.pd_1.df_1;
      tmp_19 = charSequenceLength(this_5) === 0;
    } else {
      tmp_19 = false;
    }
    if (tmp_19) {
      tmp_18 = h.sd();
    } else {
      tmp_18 = false;
    }
    if (tmp_18) {
      tmp_17 = h.ud(h.pd_1.lf(VOID, old.pd_1.df_1));
    } else {
      tmp_17 = h;
    }
    // Inline function 'kotlin.collections.set' call
    var value = tmp_17;
    out.p3(tmp2, value);
  }
  return toList(out.u1());
};
protoOf(FoodListener).mf = function (sentence, german, region) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.kf(sentence, german, region);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.qd_1 >= 0.86) {
      destination.g(element);
    }
  }
  var sure = destination;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = sure.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    if (element_0.sd()) {
      destination_0.g(element_0);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
  var _iterator__ex2g4s_1 = destination_0.i();
  while (_iterator__ex2g4s_1.j()) {
    var item = _iterator__ex2g4s_1.k();
    var tmp$ret$6 = item.pd_1;
    destination_1.g(tmp$ret$6);
  }
  return new Reading(destination_1, sort$names(sure, State_GONE_getInstance()), sort$names(sure, State_BUY_getInstance()));
};
var FoodListener_instance;
function FoodListener_getInstance() {
  if (FoodListener_instance == null)
    new FoodListener();
  return FoodListener_instance;
}
var Region_CH_instance;
var Region_DE_instance;
var Region_AT_instance;
var Region_INTL_instance;
function Companion_10() {
}
var Companion_instance_10;
function Companion_getInstance_10() {
  return Companion_instance_10;
}
var Region_entriesInitialized;
function Region_initEntries() {
  if (Region_entriesInitialized)
    return Unit_instance;
  Region_entriesInitialized = true;
  Region_CH_instance = new Region('CH', 0, 'Schweiz', 'Switzerland', 'ch.openfoodfacts.org');
  Region_DE_instance = new Region('DE', 1, 'Deutschland', 'Germany', 'de.openfoodfacts.org');
  Region_AT_instance = new Region('AT', 2, '\xD6sterreich', 'Austria', 'at.openfoodfacts.org');
  Region_INTL_instance = new Region('INTL', 3, 'International', 'International', 'world.openfoodfacts.org');
}
function Region(name, ordinal, de, en, foodFactsHost) {
  Enum.call(this, name, ordinal);
  this.pf_1 = de;
  this.qf_1 = en;
  this.rf_1 = foodFactsHost;
}
function Item(de, ch, at, en, key) {
  key = key === VOID ? null : key;
  this.uc_1 = de;
  this.vc_1 = ch;
  this.wc_1 = at;
  this.xc_1 = en;
  this.yc_1 = key;
}
function Shelf(de, en, items) {
  this.sf_1 = de;
  this.tf_1 = en;
  this.uf_1 = items;
}
function shelf($this, de, en, rows) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = lines(trimIndent(rows));
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(element)) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(item, charArrayOf([_Char___init__impl__6a9atx(124)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_0 = _iterator__ex2g4s_1.k();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$5 = toString_1(trim(isCharSequence(item_0) ? item_0 : THROW_CCE()));
      destination_1.g(tmp$ret$5);
    }
    var p = destination_1;
    var tmp = p.p(0);
    // Inline function 'kotlin.text.ifEmpty' call
    var this_1 = p.p(1);
    var tmp_0;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_1) === 0) {
      tmp_0 = p.p(0);
    } else {
      tmp_0 = this_1;
    }
    var tmp_1 = tmp_0;
    // Inline function 'kotlin.text.ifEmpty' call
    var this_2 = p.p(2);
    var tmp_2;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_2) === 0) {
      tmp_2 = p.p(0);
    } else {
      tmp_2 = this_2;
    }
    var tmp$ret$13 = tmp_2;
    var tmp$ret$14 = new Item(tmp, tmp_1, tmp$ret$13, p.p(3), getOrNull(p, 4));
    destination_0.g(tmp$ret$14);
  }
  return new Shelf(de, en, destination_0);
}
function _get_BY_NAME__mkh0ce($this) {
  var tmp0 = $this.sc_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('BY_NAME', 1, tmp, Pantry$_get_BY_NAME_$ref_6vz207(), null);
  return tmp0.q1();
}
function Pantry$shelfByName$delegate$lambda() {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  var _iterator__ex2g4s = Pantry_getInstance().rc_1.i();
  while (_iterator__ex2g4s.j()) {
    var s = _iterator__ex2g4s.k();
    var _iterator__ex2g4s_0 = s.uf_1.i();
    while (_iterator__ex2g4s_0.j()) {
      var i = _iterator__ex2g4s_0.k();
      var _iterator__ex2g4s_1 = listOf_0([i.uc_1, i.vc_1, i.wc_1, i.xc_1, replace(i.vc_1, '\xDF', 'ss')]).i();
      while (_iterator__ex2g4s_1.j()) {
        var n = _iterator__ex2g4s_1.k();
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$1 = n.toLowerCase();
        putIfAbsent(this_0, tmp$ret$1, s);
      }
    }
  }
  return this_0;
}
function Pantry$shelfByKey$delegate$lambda() {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  var _iterator__ex2g4s = Pantry_getInstance().rc_1.i();
  while (_iterator__ex2g4s.j()) {
    var s = _iterator__ex2g4s.k();
    var _iterator__ex2g4s_0 = s.uf_1.i();
    while (_iterator__ex2g4s_0.j()) {
      var i = _iterator__ex2g4s_0.k();
      var tmp0_elvis_lhs = i.yc_1;
      var tmp1_safe_receiver = tmp0_elvis_lhs == null ? RecipeBook_getInstance().vf(i.uc_1) : tmp0_elvis_lhs;
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        putIfAbsent(this_0, tmp1_safe_receiver, s);
      }
    }
  }
  return this_0;
}
function Pantry$BY_NAME$delegate$lambda() {
  var m = HashMap_init_$Create$();
  var _iterator__ex2g4s = Pantry_getInstance().tc().i();
  while (_iterator__ex2g4s.j()) {
    var i = _iterator__ex2g4s.k();
    var _iterator__ex2g4s_0 = listOf_0([i.uc_1, i.vc_1, replace(i.vc_1, '\xDF', 'ss'), i.wc_1, i.xc_1]).i();
    while (_iterator__ex2g4s_0.j()) {
      var n = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = n.toLowerCase();
      putIfAbsent(m, tmp$ret$1, i);
    }
  }
  return m;
}
function Pantry$_get_BY_NAME_$ref_6vz207() {
  return function (p0) {
    return _get_BY_NAME__mkh0ce(p0);
  };
}
function Pantry() {
  Pantry_instance = this;
  var tmp = this;
  tmp.pc_1 = lazy(Pantry$shelfByName$delegate$lambda);
  var tmp_0 = this;
  tmp_0.qc_1 = lazy(Pantry$shelfByKey$delegate$lambda);
  this.rc_1 = listOf_0([shelf(this, 'Gem\xFCse', 'Vegetables', "\n            M\xF6hren|R\xFCebli|Karotten|carrots\n            Paprika|Peperoni||bell peppers|pepper\n            Zucchini|Zucchetti||zucchini\n            Tomaten||Paradeiser|tomatoes\n            Cherrytomaten|||cherry tomatoes\n            Zwiebeln|||onions\n            Rote Zwiebeln|||red onions\n            Schalotten|||shallots\n            Knoblauch|||garlic\n            Kartoffeln||Erd\xE4pfel|potatoes\n            S\xFC\xDFkartoffeln|||sweet potatoes\n            Lauch|||leek\n            Rote Bete|Randen|Rote R\xFCben|beetroot\n            Fenchel|||fennel\n            Knollensellerie|||celeriac\n            Stangensellerie|||celery\n            Kohlrabi|||kohlrabi\n            Radieschen|Radiesli||radishes\n            Spargel|||asparagus\n            Fr\xFChlingszwiebeln|||spring onions\n            Champignons|||mushrooms\n            Steinpilze|||porcini\n            Pfifferlinge|Eierschw\xE4mmli|Eierschwammerl|chanterelles\n            Shiitake-Pilze|||shiitake mushrooms\n            Spinat|||spinach\n            Mangold|||chard\n            Brokkoli|Broccoli||broccoli\n            Blumenkohl||Karfiol|cauliflower\n            Rotkohl|Rotkabis|Rotkraut|red cabbage\n            Wei\xDFkohl|Weisskabis|Wei\xDFkraut|white cabbage\n            Wirsing|Wirz|Kohl|savoy cabbage\n            Rosenkohl|||brussels sprouts\n            Gr\xFCnkohl|Federkohl||kale\n            Pak Choi|||pak choi\n            Chinakohl|||chinese cabbage\n            K\xFCrbis|||pumpkin\n            Gurke|||cucumber\n            Feldsalat|N\xFCsslisalat|Vogerlsalat|lamb's lettuce\n            Kopfsalat|||lettuce\n            Eisbergsalat|||iceberg lettuce\n            Rucola|||rocket salad\n            Chicor\xE9e|||chicory\n            Avocado|||avocado\n            Ingwer|||ginger\n            Chili|Peperoncini||chili\n            Aubergine||Melanzani|eggplant\n            Mais|||sweetcorn\n            Gr\xFCne Bohnen|Bohnen|Fisolen|green beans\n            Zuckerschoten|Kefen||sugar snap peas\n            Erbsen|Erbsli||peas\n            Pastinaken|||parsnips\n            Petersilienwurzel|||parsley root\n            Topinambur|||jerusalem artichokes\n            Artischocken|||artichokes\n            Fleischtomaten|||beefsteak tomatoes\n            Datteltomaten|||plum cherry tomatoes|tomato\n            Spitzpaprika|Spitzpeperoni||pointed peppers\n            Bratpaprika|Bratpeperoni||padr\xF3n peppers\n            Gelbe Zucchini|Gelbe Zucchetti||yellow zucchini\n            Violette Kartoffeln||Violette Erd\xE4pfel|purple potatoes\n            Babykartoffeln|Raclettekartoffeln|Heurige Erd\xE4pfel|baby potatoes\n            Wei\xDFe Zwiebeln|||white onions\n            B\xE4rlauch|||wild garlic (ramsons) herb|herbs\n            Austernpilze|||oyster mushrooms\n            Kr\xE4uterseitlinge|||king oyster mushrooms|mushroom\n            Portobello-Pilze|||portobello mushrooms\n            Enoki-Pilze|||enoki mushrooms\n            Getrocknete Steinpilze|||dried porcini\n            Morcheln|||morel mushrooms|mushroom\n            Babyspinat|||baby spinach\n            Romanesco|||romanesco|broccoli\n            St\xE4ngelkohl|Cima di Rapa||broccoli rabe|broccoli\n            Bimi|||tenderstem broccoli|broccoli\n            Spitzkohl|Spitzkabis|Spitzkraut|pointed cabbage|cabbage\n            Butternut-K\xFCrbis|||butternut squash\n            Hokkaidok\xFCrbis|Knirps-K\xFCrbis||red kuri squash\n            Mini-Gurken|||mini cucumbers\n            Romanasalat|Lattich||romaine lettuce\n            Endivie|||endive lettuce\n            Radicchio|Cicorino rosso||radicchio|lettuce\n            Eichblattsalat|||oak leaf lettuce\n            Kresse|||garden cress herb|herbs\n            Brunnenkresse|||watercress herb|herbs\n            Rettich|||daikon radish\n            Meerrettich||Kren|horseradish|radish\n            Schwarzwurzeln|||black salsify\n            Steckr\xFCben|Bodenkohlrabi||rutabaga|rootveg\n            Wei\xDFe R\xFCben|R\xE4ben||turnips|rootveg\n            Gr\xFCner Spargel|||green asparagus\n            Wei\xDFer Spargel|||white asparagus\n            Okraschoten|||okra|vegmix\n            Maiskolben|||corn on the cob\n            Babymais|||baby corn\n            Dicke Bohnen|Saubohnen|Puffbohnen|broad beans|beans\n            Sojasprossen|||bean sprouts|vegmix\n            Jackfruit|||jackfruit|fruit\n            Yamswurzel|||yam|rootveg\n            Maniok|||cassava|rootveg\n            Kochbananen|||plantains|banana\n            Habanero|||habanero chili|chili\n            Jalape\xF1os|||jalape\xF1os\n        "), shelf(this, 'Obst', 'Fruit', '\n            \xC4pfel|||apples\n            Birnen|||pears\n            Bananen|||bananas\n            Zitronen|||lemons\n            Limetten|||limes\n            Orangen|||oranges\n            Mandarinen|||mandarins\n            Trauben|||grapes\n            Kiwis|||kiwis\n            Mango|||mango\n            Ananas|||pineapple\n            Erdbeeren||Erdbeeren|strawberries\n            Himbeeren|||raspberries\n            Heidelbeeren|||blueberries\n            Kirschen|||cherries|berries\n            Pfirsiche|||peaches\n            Aprikosen||Marillen|apricots\n            Pflaumen|Zwetschgen|Zwetschken|plums\n            Melone|||melon\n            Granatapfel|||pomegranate\n            Rosinen|||raisins\n            Datteln|||dates\n            Getrocknete Aprikosen|||dried apricots\n            Nektarinen|||nectarines\n            Mirabellen|||mirabelle plums|fruit\n            Brombeeren|||blackberries\n            Johannisbeeren||Ribisel|redcurrants|berries\n            Stachelbeeren|||gooseberries|berries\n            Cranberrys|||cranberries\n            Preiselbeeren|||lingonberries|berries\n            Holunderbeeren|||elderberries|berries\n            Wassermelone|||watermelon\n            Honigmelone|||honeydew melon|fruit\n            Papaya|||papaya|fruit\n            Passionsfrucht|||passion fruit|fruit\n            Litschis|||lychees|fruit\n            Kaki|||persimmon|fruit\n            Feigen|||figs|fruit\n            Getrocknete Feigen|||dried figs|fruit\n            Quitten|||quinces|fruit\n            Rhabarber|||rhubarb|fruit\n            Grapefruit|||grapefruit\n            Clementinen|||clementines\n            Blutorangen|||blood oranges\n            Sternfrucht|||star fruit|fruit\n            Drachenfrucht|||dragon fruit|fruit\n            Getrocknete Cranberrys|||dried cranberries\n            Getrocknete Mango|||dried mango\n            Apfelringe|||dried apple rings|fruit\n            Tamarinde|||tamarind|fruit\n        '), shelf(this, 'Kr\xE4uter & Gew\xFCrze', 'Herbs & spices', "\n            Basilikum|||basil\n            Petersilie|||parsley\n            Schnittlauch|||chives\n            Koriander|||cilantro\n            Dill|||dill\n            Minze|||mint\n            Thymian|||thyme\n            Rosmarin|||rosemary\n            Oregano|||oregano\n            Salbei|||sage\n            Lorbeerbl\xE4tter|||bay leaves\n            Kr\xE4utermischung|||mixed herbs\n            Salz|||salt\n            Schwarzer Pfeffer|||black pepper\n            Paprikapulver|||paprika powder\n            Currypulver|||curry powder\n            Kreuzk\xFCmmel|||cumin\n            Zimt|||cinnamon\n            Kurkuma|||turmeric\n            Muskatnuss|||nutmeg\n            Chiliflocken|||chili flakes\n            Garam Masala|||garam masala\n            Gem\xFCsebr\xFChe|Gem\xFCsebouillon|Gem\xFCsesuppe W\xFCrfel|vegetable stock\n            W\xFCrzmischung|Aromat||seasoning spice\n            Majoran|||marjoram\n            Estragon|||tarragon\n            Kerbel|||chervil|herbs\n            Bohnenkraut|||savory herb|herbs\n            Thai-Basilikum|||thai basil\n            Zitronengras|||lemongrass|herbs\n            Kaffirlimettenbl\xE4tter|||kaffir leaves|herbs\n            Currybl\xE4tter|||curry leaves|herbs\n            Kr\xE4uter der Provence|||herbes de provence\n            Italienische Kr\xE4uter|||italian herbs\n            Liebst\xF6ckel|||lovage|herbs\n            Zitronenmelisse|||balm herb|herbs\n            Wei\xDFer Pfeffer|||white pepper spice|spices\n            Meersalz|||sea salt\n            Kr\xE4utersalz|||herb-seasoned salt|spices\n            Ger\xE4uchertes Paprikapulver|||smoked paprika|spices\n            Scharfes Paprikapulver|||hot paprika powder|spices\n            Cayennepfeffer|||cayenne pepper\n            K\xFCmmel|||caraway|spices\n            Korianderk\xF6rner|||coriander seed spice|spices\n            Fenchelsamen|||fennel seed spice|spices\n            Kardamom|||cardamom|spices\n            Gew\xFCrznelken|||cloves|spices\n            Sternanis|||star anise|spices\n            Piment|||allspice|spices\n            Wacholderbeeren|||juniper|spices\n            Safran|||saffron|spices\n            Sumach|||sumac|spices\n            Zatar|||za'atar|spices\n            Ras el Hanout|||ras el hanout|spices\n            Berbere|||berbere|spices\n            Bockshornklee|||fenugreek|spices\n            Schwarzk\xFCmmel|||nigella|spices\n            Senfk\xF6rner|||mustard seeds|spices\n            F\xFCnf-Gew\xFCrze-Pulver|||five-spice|spices\n            Tandoori-Gew\xFCrz|||tandoori spice|spices\n            Taco-Gew\xFCrz|||taco spice|spices\n            Falafel-Gew\xFCrz|||kofta spice|spices\n            Raclette-Gew\xFCrz|||raclette-style seasoning|spices\n            Knoblauchpulver|||garlic powder|spices\n            Zwiebelpulver|||onion powder|spices\n            Ingwerpulver|||ground dried ginger|spices\n            Hefeflocken|||nutritional yeast|spices\n            Fleur de Sel|||fleur de sel|spices\n            Kala Namak|||kala namak|spices\n            Lebkuchengew\xFCrz|||gingerbread spice|spices\n        "), shelf(this, 'Milch, K\xE4se & Eier', 'Dairy & eggs', "\n            Milch|||milk\n            Buttermilch|||buttermilk\n            Schlagsahne|Vollrahm|Schlagobers|whipping cream\n            Kochsahne|Halbrahm|Kochobers|cooking cream\n            Saucenrahm|Saucenhalbrahm||cooking cream for sauces\n            Saure Sahne|Saurer Halbrahm|Sauerrahm|sour cream\n            Cr\xE8me fra\xEEche|||cr\xE8me fra\xEEche\n            Schmand|||sour cream (thick)\n            Butter|||butter\n            Joghurt|Joghurt nature||plain yogurt\n            Griechischer Joghurt|||greek yogurt\n            Quark|||quark\n            Skyr|||skyr\n            H\xFCttenk\xE4se|||cottage cheese\n            Frischk\xE4se|||cream cheese\n            Kefir|||kefir\n            Gouda|||gouda\n            Emmentaler|||emmental\n            Gruy\xE8re|||gruy\xE8re\n            Appenzeller|||appenzeller\n            Bergk\xE4se|||mountain cheese\n            Raclettek\xE4se|||raclette cheese\n            Fondue-Mischung|Fondue moiti\xE9-moiti\xE9||fondue cheese\n            Reibk\xE4se|||grated cheese\n            Parmesan|||parmesan\n            Sbrinz|||sbrinz\n            Mozzarella|||mozzarella\n            Burrata|||burrata\n            Feta|||feta\n            Ziegenk\xE4se|||goat cheese\n            Mascarpone|||mascarpone\n            Ricotta|||ricotta\n            Halloumi|||halloumi\n            Paneer|||paneer\n            Eier|||eggs\n            Laktosefreie Milch|||lactose-free milk\n            Kondensmilch|||condensed milk|milk\n            Milchpulver|||milk powder|milk\n            Kaffeerahm|||coffee cream|cream\n            Mascarponecreme|||mascarpone cream dessert\n            Butterschmalz|Bratbutter||clarified butter\n            Kr\xE4uterbutter|||herb butter|butter\n            Fruchtjoghurt|||fruit yogurt\n            Ayran|||ayran yogurt drink|yogurt\n            Kr\xE4uterquark|||herb quark|quark\n            Tilsiter|||tilsiter cheese\n            Vacherin|||vacherin\n            T\xEAte de Moine|||t\xEAte de moine\n            Brie|||brie|cheese\n            Camembert|||camembert|cheese\n            Gorgonzola|||gorgonzola|cheese\n            Roquefort|||roquefort|cheese\n            Cheddar|||cheddar\n            Manchego|||manchego|cheese\n            Edamer|||edam|cheese\n            Butterk\xE4se|||butter cheese|cheese\n            Provolone|||provolone|cheese\n            Scamorza|||scamorza|cheese\n            Schmelzk\xE4se|||processed cheese\n            Comt\xE9|||comt\xE9|cheese\n            Limburger|||limburger|cheese\n            Pecorino|||pecorino\n            Grana Padano|||grana padano\n            B\xFCffelmozzarella|||buffalo mozzarella\n            Mini-Mozzarella|||mini mozzarella balls\n            Hirtenk\xE4se|||shepherd's feta\n            Grillk\xE4se|||grilling halloumi|halloumi\n            Wachteleier|||quail eggs\n            Vanillepudding|Vanillecreme||vanilla custard with milk|milk\n        "), shelf(this, 'Pflanzliche Alternativen', 'Plant-based', '\n            Tofu natur|Tofu nature||plain tofu\n            R\xE4uchertofu|||smoked tofu\n            Seidentofu|||silken tofu\n            Tempeh|||tempeh\n            Seitan|||seitan\n            Veganes Hack|Vegi-Hack|Veganes Faschiertes|vegan mince\n            Veganes Geschnetzeltes|Vegi-Geschnetzeltes||vegan strips\n            Vegane H\xE4hnchenst\xFCcke|Vegi-Poulet||vegan chicken\n            Veggie-Burger|Vegi-Burger||veggie burger\n            Veggie-Nuggets|Vegi-Nuggets||veggie nuggets\n            Vegane W\xFCrstchen|Vegi-W\xFCrstli|Vegane W\xFCrstel|vegan sausages\n            Vegane Schnitzel|Vegi-Schnitzel||vegan schnitzel\n            Sojaschnetzel|||soy chunks\n            Falafel|||falafel\n            Haferdrink|||oat drink\n            Sojadrink|||soy drink\n            Mandeldrink|||almond drink\n            Reisdrink|||rice drink\n            Kokosdrink|||coconut drink|plantmilk\n            Hafer Cuisine|Haferrahm||oat cream|cream\n            Soja Cuisine|||soya cuisine\n            Sojajoghurt|||soy yogurt\n            Kokosjoghurt|||coconut yogurt|yogurt\n            Veganer Frischk\xE4se|||vegan cream cheese\n            Veganer K\xE4se|||vegan cheese\n            Margarine|||margarine\n            Vegane Mayonnaise|||vegan mayo\n            Marinierter Tofu|||marinated tofu\n            Tofu mit Kr\xE4utern|Kr\xE4utertofu||herb tofu|tofu\n            Veganer Aufschnitt|Vegi-Aufschnitt||vegan deli slices|meatalt\n            Veganer Speck|Vegi-Speck||plant-based bacon|meatalt\n            Vegane Fischst\xE4bchen|Vegi-Fischst\xE4bli||plant-based fish fingers|meatalt\n            Vegane Cordon bleus|Vegi-Cordon-bleu||plant-based cordon bleu|meatalt\n            Vegane Hackb\xE4llchen|Vegi-B\xE4llchen||plant-based meatballs|meatalt\n            Vegane Bratwurst|Vegi-Bratwurst||plant-based bratwurst|meatalt\n            Cervelat vegetarisch|Vegi-Cervelat||plant-based cervelat|meatalt\n            Vegetarischer D\xF6ner|Vegi-Kebab||plant-based kebab|meatalt\n            Quorn-St\xFCcke|||quorn pieces|meatalt\n            Lupinenschnitzel|||lupin schnitzel|meatalt\n            Dinkeldrink|||spelt drink|plantmilk\n            Cashewdrink|||cashew drink|plantmilk\n            Erbsendrink|||pea drink|plantmilk\n            Haferjoghurt|||oat-based yogurt|yogurt\n            Veganer Feta|||vegan feta\n            Veganer Mozzarella|||vegan mozzarella|mozzarella\n            Veganer Parmesan|||vegan parmesan\n            Vegane Sahne|Veganer Rahm|Veganes Obers|vegan cream|cream\n            Ei-Ersatz|||egg replacer|-\n        '), shelf(this, 'Nudeln, Reis & Getreide', 'Pasta, rice & grains', '\n            Spaghetti|||spaghetti\n            Vollkornspaghetti|||wholemeal spaghetti\n            Makkaroni|H\xF6rnli||macaroni\n            Penne|||penne\n            Fusilli|||fusilli\n            Tagliatelle|||tagliatelle\n            Lasagnebl\xE4tter|||lasagna sheets\n            Ravioli|||ravioli\n            Tortellini|||tortellini\n            Sp\xE4tzle|Sp\xE4tzli|Nockerl|sp\xE4tzle\n            Kn\xF6pfle|Kn\xF6pfli||kn\xF6pfli\n            Gnocchi|||gnocchi\n            Mie-Nudeln|||egg noodles (mie)\n            Reisnudeln|||rice noodles\n            Glasnudeln|||glass noodles\n            Udon-Nudeln|||udon noodles\n            Risottoreis|||risotto rice\n            Basmatireis|||basmati rice\n            Jasminreis|||jasmine rice\n            Vollkornreis|||brown rice\n            Milchreis|||rice pudding rice\n            Polenta|Polenta / Bramata||polenta\n            Couscous|||couscous\n            Quinoa|||quinoa\n            Bulgur|||bulgur\n            Haferflocken|||rolled oats\n            Mehl|||flour\n            Dinkelmehl|||spelt flour\n            Speisest\xE4rke|Maizena||cornstarch\n            Paniermehl|||breadcrumbs\n            Linguine|||linguine|pasta\n            Bucatini|||bucatini|pasta\n            Farfalle|||farfalle\n            Rigatoni|||rigatoni\n            Orecchiette|||orecchiette\n            Conchiglie|||conchiglie|pasta\n            Pappardelle|||pappardelle|pasta\n            Cannelloni|||cannelloni\n            Orzo|Orzo / Risoni||orzo|pasta\n            Suppennudeln|||soup pasta\n            Eiernudeln|||egg pasta|pasta\n            Frische Pasta|||fresh pasta\n            Vollkornnudeln|||wholemeal pasta\n            Linsennudeln|||red pulse pasta|pasta\n            Glutenfreie Nudeln|||gluten-free pasta\n            Schupfnudeln|||finger-shaped sp\xE4tzle|spaetzle\n            Ramen-Nudeln|||ramen|noodles\n            Soba-Nudeln|||soba|noodles\n            Reispapier|||rice paper|noodles\n            Langkornreis|||long-grain rice\n            Sushireis|||sushi rice\n            Wildreis|||wild rice\n            Roter Reis|||red rice\n            Schwarzer Reis|||black rice\n            Express-Reis|||microwave rice|rice\n            Hirse|||millet|quinoa\n            Buchweizen|||buckwheat|oats\n            Gerste|Rollgerste|Rollgerste|pearl barley|oats\n            Gr\xFCnkern|||green spelt|oats\n            Dinkelk\xF6rner|||spelt grains|oats\n            Freekeh|||freekeh|bulgur\n            Amaranth|||amaranth|quinoa\n            Ebly|||tender wheat|oats\n            Perlcouscous|||pearl couscous|couscous\n            Grie\xDF|Griess||semolina|flour\n            Vollkornmehl|||wholemeal flour\n            Roggenmehl|||rye flour\n            Ruchmehl|||swiss dark flour\n            Zopfmehl|||bread flour|flour\n            Kn\xF6pflimehl|||sp\xE4tzle flour|flour\n            Buchweizenmehl|||buckwheat flour|flour\n            Kichererbsenmehl|||chickpea flour|flour\n            Mandelmehl|||almond flour|flour\n            Reismehl|||rice flour|flour\n            Maismehl|||cornmeal|polenta\n            Kartoffelst\xE4rke|||potato starch|flour\n            Haferkleie|||oat bran\n            Panko|||panko|bread\n        '), shelf(this, 'Brot & Backwaren', 'Bread & bakery', '\n            Brot|||bread\n            Vollkornbrot|||wholemeal bread\n            Br\xF6tchen|Weggli|Semmeln|bread rolls\n            Hefezopf|Zopf|Striezel|plaited bread|bread\n            Croissants|Gipfeli|Kipferl|croissants\n            Toastbrot|||toast bread\n            Baguette|||baguette\n            Fladenbrot|||flatbread\n            Pita|||pita bread\n            Naan|||naan bread\n            Tortillas|||tortillas\n            Kn\xE4ckebrot|||crispbread\n            Cracker|||crackers\n            Grissini|||grissini\n            Roggenbrot|||rye bread\n            Dinkelbrot|||spelt bread|bread\n            Sauerteigbrot|||sourdough bread\n            Ruchbrot|||swiss dark bread\n            Eiwei\xDFbrot|||protein bread|bread\n            Pumpernickel|||pumpernickel bread|bread\n            Ciabatta|||ciabatta|bread\n            Focaccia|||focaccia|bread\n            Burgerbr\xF6tchen|Hamburgerbr\xF6tli|Burger-Buns|burger buns|bread\n            Hotdog-Br\xF6tchen|Hotdog-Br\xF6tli||hot dog buns|bread\n            Laugenbrezeln|Laugenbrezel|Laugenbrezen|pretzels|bread\n            Laugenbr\xF6tchen|Silserli|Laugenweckerl|lye bread rolls|bread\n            Bagels|||bagels\n            Zwieback|||zwieback\n            Reiswaffeln|||puffed rice cakes|bread\n            Maiswaffeln|||puffed corn cakes|bread\n            Taco-Schalen|||taco shells|tortilla\n            Tortilla-Chips|||tortilla chips|tortilla\n            D\xFCr\xFCm-Fladen|||d\xFCr\xFCm wraps|tortilla\n            Cro\xFBtons|||croutons|bread\n        '), shelf(this, 'H\xFClsenfr\xFCchte & Konserven', 'Pulses & tins', '\n            Kichererbsen|||chickpeas\n            Rote Linsen|||red lentils\n            Braune Linsen|||brown lentils\n            Beluga-Linsen|||beluga lentils\n            Kidneybohnen|||kidney beans\n            Wei\xDFe Bohnen|Weisse Bohnen||white beans\n            Schwarze Bohnen|||black beans\n            Edamame|||edamame\n            Mais aus der Dose|Mais (Dose)||canned sweetcorn\n            Erbsen & M\xF6hren|Erbsli & R\xFCebli|Erbsen & Karotten|peas & carrots|vegmix\n            Gehackte Tomaten|Pelati||canned tomatoes\n            Passata|||passata\n            Tomatenmark|Tomatenp\xFCree||tomato paste\n            Getrocknete Tomaten|||sundried tomatoes\n            Tomatensauce|Tomatensauce / Sugo||tomato sauce|tomatocan\n            Kokosmilch|||coconut milk\n            Kokoscreme|Kokosrahm||coconut cream\n            Oliven|||olives\n            Kapern|||capers\n            Essiggurken|Essiggurken / Cornichons|Gurkerl|pickles\n            Artischockenherzen|||artichoke hearts\n            Ananas aus der Dose|Ananas (Dose)||canned pineapple\n            Apfelmus|||apple sauce\n            Hummus|||hummus\n            Ajvar|||ajvar\n            Gr\xFCne Linsen|||green lentils\n            Berglinsen|||mountain lentils\n            Gelbe Linsen|||yellow lentils\n            Linsen aus der Dose|Linsen (Dose)||canned lentils\n            Getrocknete Kichererbsen|||dried chickpeas\n            Borlottibohnen|||borlotti beans\n            Cannellini-Bohnen|||cannellini beans\n            Mungbohnen|||mung beans\n            Limabohnen|||lima beans\n            Pintobohnen|||pinto beans\n            Gebackene Bohnen|Baked Beans||baked beans|beans\n            Refried Beans|||refried beans\n            Chilibohnen|||beans in chilli sauce\n            Getrocknete Erbsen|||dried split peas\n            Sch\xE4ltomaten|||peeled canned tomatoes|tomatocan\n            Kirschtomaten aus der Dose|Cherrytomaten (Dose)||tinned cherry canned tomatoes|tomatocan\n            Sauerkraut|||sauerkraut|pickles\n            Rotkohl aus dem Glas|Rotkraut (Glas)||jarred red cabbage\n            Rote Bete vakuumiert|Randen gekocht|Rote R\xFCben gekocht|cooked beetroot\n            Pilze aus der Dose|Champignons (Dose)||tinned mushrooms\n            Ger\xF6stete Paprika|Peperoni im Glas||roasted peppers in a jar|pepper\n            Silberzwiebeln|||pickled silverskins|pickles\n            Pfirsiche aus der Dose|Pfirsiche (Dose)||canned peaches\n            Birnen aus der Dose|Birnen (Dose)||canned pears\n            Palmherzen|||hearts of palm|vegmix\n            Bambussprossen|||bamboo shoots|vegmix\n            Wasserkastanien|||water chestnuts|vegmix\n            Kimchi|||kimchi|pickles\n            Weinbl\xE4tter|||vine leaves|vegmix\n            Maroni|Marroni||chestnuts|nuts\n        '), shelf(this, 'Saucen, \xD6l & Essig', 'Sauces, oil & vinegar', '\n            Sojasauce|||soy sauce\n            Teriyakisauce|||teriyaki sauce\n            Sweet-Chili-Sauce|||sweet chili sauce\n            Rote Currypaste|||red curry paste\n            Gr\xFCne Currypaste|||green curry paste\n            Pesto|Pesto alla genovese||pesto\n            Pesto rosso|||red pesto\n            Senf|||mustard\n            Ketchup|||ketchup\n            Mayonnaise|||mayonnaise\n            Salatdressing|Salatsauce||salad dressing\n            Oliven\xF6l|||olive oil\n            Raps\xF6l|||rapeseed oil\n            Sonnenblumen\xF6l|||sunflower oil\n            Sesam\xF6l|||sesame oil\n            Balsamico|||balsamic vinegar\n            Wei\xDFweinessig|Weissweinessig||white wine vinegar\n            Apfelessig|||cider vinegar\n            Tamari|||tamari\n            S\xFC\xDFe Sojasauce|||kecap manis soy|soy\n            Vegane Austernsauce|||mushroom sauce, oyster style|soy\n            Hoisinsauce|||hoisin|soy\n            Misopaste|||miso paste|soy\n            Sriracha|||sriracha|chili\n            Sambal Oelek|||sambal oelek|chili\n            Harissa|||harissa|chili\n            Gochujang|||gochujang|chili\n            Tabasco|||tabasco|chili\n            Wasabi|||wasabi|radish\n            Gelbe Currypaste|||yellow curry paste\n            Tikka-Masala-Sauce|||tikka masala curry sauce|curry\n            Currysauce|||curry sauce\n            Barbecuesauce|BBQ-Sauce||bbq sauce|ketchup\n            Cocktailsauce|||cocktail sauce|mayo\n            Tatarsauce|||tartare sauce|mayo\n            Aioli|||aioli\n            Sauce Hollandaise|||hollandaise|mayo\n            Erdnusssauce|||satay peanut sauce|nuts\n            Dijon-Senf|||dijon\n            K\xF6rniger Senf|||wholegrain mustard\n            S\xFC\xDFer Senf|||sweet mustard\n            Mango-Chutney|||mango chutney|jam\n            Salsa|||salsa|tomatocan\n            Arrabbiata-Sauce|||arrabbiata sauce|tomatocan\n            Bratensauce|||vegetarian gravy|stock\n            Kokos\xF6l|||coconut oil|oil\n            Erdnuss\xF6l|||groundnut cooking oil|oil\n            Walnuss\xF6l|Baumnuss\xF6l||walnut cooking oil|oil\n            K\xFCrbiskern\xF6l||Kern\xF6l|pumpkin seed cooking oil|oil\n            Lein\xF6l|||linseed cooking oil|oil\n            Brat\xF6l|||frying oil|oil\n            Reisessig|||rice vinegar\n            Rotweinessig|||red wine vinegar|vinegar\n            Balsamico-Creme|||balsamic glaze\n            Fl\xFCssigrauch|||liquid smoke|spices\n            Hefeextrakt|Cenovis||yeast extract|stock\n        '), shelf(this, 'Backen, S\xFC\xDFes & Fr\xFChst\xFCck', 'Baking, sweets & breakfast', '\n            Zucker|||sugar\n            Puderzucker|||icing sugar\n            Rohrzucker|||cane sugar\n            Vanillezucker|||vanilla sugar\n            Backpulver|||baking powder\n            Trockenhefe|||dry yeast\n            Honig|||honey\n            Ahornsirup|||maple syrup\n            Agavendicksaft|||agave syrup\n            Konfit\xFCre|Konfit\xFCre||jam\n            Nuss-Nougat-Creme|Nuss-Nougat-Creme||hazelnut spread\n            Schokolade|Schoggi||chocolate\n            Kakaopulver|||cocoa powder\n            M\xFCsli|M\xFCesli||muesli\n            Cornflakes|||cornflakes\n            Granola|||granola\n            Erdnussbutter|||peanut butter\n            Brauner Zucker|||brown sugar\n            Gelierzucker|||jam-setting sugar|sugar\n            Kokosbl\xFCtenzucker|||coconut blossom sugar|sugar\n            Xylit|Birkenzucker||xylitol|sugar\n            Zuckerr\xFCbensirup|Birnel||fruit syrup|honey\n            Dattelsirup|||date syrup|honey\n            Frische Hefe|||fresh yeast\n            Natron|||baking soda\n            Vanilleschote|Vanillest\xE4ngel||vanilla pod\n            Vanilleextrakt|||vanilla extract\n            Agar-Agar|||agar-agar\n            Puddingpulver|Cremepulver||custard powder (baking)|baking\n            Zartbitterschokolade|Dunkle Schokolade||dark chocolate\n            Milchschokolade|Milchschoggi||milk chocolate|chocolate\n            Wei\xDFe Schokolade|Weisse Schoggi||white chocolate|chocolate\n            Schokotropfen|Schoggiw\xFCrfeli||chocolate chips\n            Kuvert\xFCre|Couverture||couverture|chocolate\n            Marzipan|||marzipan|nuts\n            Kokosraspel|||desiccated coconut|coconutmilk\n            Erdbeerkonfit\xFCre|||strawberry jam|jam\n            Aprikosenkonfit\xFCre||Marillenmarmelade|apricot jam|jam\n            Butterkekse|Petit Beurre||petit beurre biscuits|baking\n            L\xF6ffelbiskuits||Biskotten|ladyfingers|baking\n            Amarettini|||amarettini|baking\n            Haferkekse|||oat biscuits|baking\n            Lebkuchen|||gingerbread biscuits|baking\n            Marshmallows|||marshmallows|-\n            Fruchtgummi|||fruit gums|-\n            Schokoriegel|||chocolate bar|-\n            M\xFCsliriegel|Getreideriegel||cereal bar|-\n            Bircherm\xFCsli|Bircherm\xFCesli||bircher muesli\n            Puffreis|||puffed cereal|muesli\n            Kaffee|||coffee|-\n            Schwarztee|||black tea|-\n            Apfelsaft|||apple juice|-\n            Orangensaft|||orange juice\n            Traubensaft|||grape juice|-\n            Tomatensaft|||tomato juice|-\n            Wei\xDFwein|Weisswein||white wine|fruit\n            Rotwein|||red wine|fruit\n            Bier|||beer|-\n        '), shelf(this, 'N\xFCsse & Samen', 'Nuts & seeds', '\n            Waln\xFCsse|Baumn\xFCsse||walnuts\n            Haseln\xFCsse|||hazelnuts\n            Mandeln|||almonds\n            Cashewn\xFCsse|||cashews\n            Erdn\xFCsse|||peanuts\n            Pistazien|||pistachios\n            Pinienkerne|||pine nuts\n            Sonnenblumenkerne|||sunflower seeds\n            K\xFCrbiskerne|||pumpkin seeds\n            Leinsamen|||linseed\n            Chiasamen|||chia seeds\n            Sesam|||sesame\n            Tahini|||tahini\n            Paran\xFCsse|||brazil nuts\n            Pekann\xFCsse|||pecans\n            Macadamian\xFCsse|||macadamia nuts\n            Nussmischung|||mixed nuts\n            Studentenfutter|||trail mix nuts|nuts\n            Gemahlene Mandeln|||ground almonds\n            Mandelbl\xE4ttchen|Mandelbl\xE4ttli||flaked almonds\n            Mandelmus|||almond butter|nuts\n            Cashewmus|||cashew butter|nuts\n            Hanfsamen|||hemp seeds|nuts\n            Schwarzer Sesam|||black sesame\n            Mohn|||poppy seeds|nuts\n            R\xF6stzwiebeln|||crispy fried onions|onion\n        '), shelf(this, 'Teige & K\xFChlregal', 'Pastry & chilled', '\n            M\xFCrbeteig|Kuchenteig|M\xFCrbteig|shortcrust pastry\n            Bl\xE4tterteig|||puff pastry\n            Pizzateig|||pizza dough\n            Flammkuchenteig|||tarte flamb\xE9e dough\n            Strudelteig|||strudel pastry|shortcrust\n            Guacamole|||guacamole\n            Tzatziki|||tzatziki\n            Quicheteig|||quiche pastry (shortcrust)|shortcrust\n            Filoteig|||filo pastry|puffpastry\n            Pasteten|Pastetli||vol-au-vent pastry shells|puffpastry\n            Lebkuchenteig|||gingerbread dough (baking)|-\n            Pl\xE4tzchenteig|Guetzliteig|Keksteig|cookie dough (baking)|-\n            Fertig-R\xF6sti-Teig|||grated potato mix|potato\n            Frischer Kartoffelteig|||fresh potato dough|potato\n            Baba Ganoush|||baba ganoush (eggplant)|eggplant\n            Antipasti|||antipasti vegetables|vegmix\n            Kartoffelsalat|||potato salad|potato\n            Coleslaw|||coleslaw cabbage salad|cabbage\n            Algensalat|||seaweed salad|vegmix\n            Nori-Bl\xE4tter|||nori sheets|vegmix\n            Wakame|||wakame|vegmix\n        '), shelf(this, 'Tiefk\xFChl & Fertiggerichte', 'Frozen & ready meals', '\n            Tiefk\xFChlerbsen|Erbsli (tiefgek\xFChlt)||frozen peas\n            Rahmspinat|||creamed spinach|spinach\n            Gem\xFCsemischung|||mixed vegetables\n            Wokgem\xFCse|||wok vegetables\n            Beerenmischung|||mixed berries\n            Pommes frites|||fries\n            R\xF6sti|R\xF6sti||hash browns (r\xF6sti)\n            Kroketten|||croquettes\n            Tiefk\xFChlpizza|||frozen pizza\n            Fr\xFChlingsrollen|||spring rolls\n            Gem\xFCse-Lasagne|||vegetable lasagna\n            Quiche|||quiche\n            Fertigsuppe|||instant soup\n            Tiefk\xFChlspinat|Blattspinat (tiefgek\xFChlt)||frozen spinach\n            Tiefk\xFChlbohnen|Bohnen (tiefgek\xFChlt)||frozen green beans\n            Tiefk\xFChlbrokkoli|Broccoli (tiefgek\xFChlt)||frozen broccoli\n            Tiefk\xFChl-Blumenkohl|Blumenkohl (tiefgek\xFChlt)|Tiefk\xFChl-Karfiol|frozen cauliflower\n            Tiefk\xFChl-Edamame|||frozen edamame\n            Tiefk\xFChlkr\xE4uter|||frozen herbs\n            Tiefk\xFChlhimbeeren|||frozen raspberries\n            Tiefk\xFChlmango|||frozen mango\n            Kartoffelp\xFCree-Pulver|Kartoffelstock (Pulver)||mashed potato flakes|potato\n            Wedges|Country Cuts||potato wedges|potato\n            Vanilleeis|Vanilleglace||vanilla ice cream|cream\n            Ratatouille|||ratatouille\n            Gyoza|||frozen gyoza|readymeal\n            Samosas|||frozen samosas|readymeal\n            K\xE4sek\xFCchlein|Ch\xE4sch\xFCechli||cheese tartlets|-\n            Tomatensuppe|||tomato soup|readymeal\n            K\xFCrbissuppe|||pumpkin soup|readymeal\n        ')]);
  var tmp_1 = this;
  tmp_1.sc_1 = lazy(Pantry$BY_NAME$delegate$lambda);
}
protoOf(Pantry).wf = function (name) {
  var tmp = _get_BY_NAME__mkh0ce(this);
  // Inline function 'kotlin.text.trim' call
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$2 = toString_1(trim(isCharSequence(name) ? name : THROW_CCE())).toLowerCase();
  return tmp.t1(tmp$ret$2);
};
protoOf(Pantry).tc = function () {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = this.rc_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var list = element.uf_1;
    addAll(destination, list);
  }
  return destination;
};
var Pantry_instance;
function Pantry_getInstance() {
  if (Pantry_instance == null)
    new Pantry();
  return Pantry_instance;
}
function Region_CH_getInstance() {
  Region_initEntries();
  return Region_CH_instance;
}
function Region_DE_getInstance() {
  Region_initEntries();
  return Region_DE_instance;
}
function Region_AT_getInstance() {
  Region_initEntries();
  return Region_AT_instance;
}
function Item_0(key, de, en, words) {
  this.xf_1 = key;
  this.yf_1 = de;
  this.zf_1 = en;
  this.ag_1 = words;
}
function RecipeBook() {
  RecipeBook_instance = this;
  this.zc_1 = Region_CH_getInstance();
  var tmp = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = lines('tomato|Tomaten|tomatoes|tomate,tomato,cherrytomat,paradeis,paradeiser,getrocknete tomaten,dried tomato,sundried\nonion|Zwiebel|onion|zwiebel,onion,schalotte,shallot\ngarlic|Knoblauch|garlic|knoblauch,garlic\npotato|Kartoffeln|potatoes|kartoffel,potato,erd\xE4pfel,r\xF6sti,roesti,pommes,frites,fries,kroketten,croquette,kartoffelstock,mashed potato,hash brown\ncarrot|Karotten|carrots|karotte,m\xF6hre,moehre,r\xFCebli,carrot\npepper|Paprika|bell pepper|paprika,pepper,peperoni,ajvar,bell pepper\nzucchini|Zucchini|zucchini|zucchini,courgette,zucchetti\neggplant|Aubergine|eggplant|aubergine,eggplant,melanzani\nmushroom|Champignons|mushrooms|champignon,pilz,mushroom,steinpilz,shiitake,austernpilz,eierschwamm,pfifferling,porcini,chanterelle,eierschw\xE4mm\nspinach|Spinat|spinach|spinat,spinach,mangold,chard,rahmspinat,creamed spinach,blattspinat\nbroccoli|Brokkoli|broccoli|brokkoli,broccoli\ncauliflower|Blumenkohl|cauliflower|blumenkohl,cauliflower,karfiol\ncabbage|Kohl|cabbage|kohl,cabbage,wei\xDFkohl,rotkohl,rotkraut,wei\xDFkraut,weisskraut,sauerkraut,wirz,wirsing,rosenkohl,federkohl,gr\xFCnkohl,pak choi,pak-choi,chinakohl,kale,brussels sprout,savoy,spitzkohl,kabis\nleek|Lauch|leek|lauch,porree,leek\ncucumber|Gurke|cucumber|gurke,cucumber\nlettuce|Salat|lettuce|blattsalat,kopfsalat,lettuce,rucola,rocket,eisberg,n\xFCsslisalat,feldsalat,vogerlsalat,lattich,eisbergsalat,chicor\xE9e,chicoree,endivie,radicchio,lollo,salad,romana,chicory\navocado|Avocado|avocado|avocado,guacamole\ncorn|Mais|corn|mais,corn\npeas|Erbsen|peas|erbse,peas,kefen,zuckerschote,erbsli,snow pea,sugar snap,mange\nbeans|Bohnen|beans|bohne,beans,kidney,fisolen,edamame,borlotti,cannellini,weisse bohnen,wei\xDFe bohnen,schwarze bohnen,black beans,white beans,green beans\nchickpeas|Kichererbsen|chickpeas|kichererbse,chickpea,hummus,houmous\nlentils|Linsen|lentils|linse,lentil,beluga\npumpkin|K\xFCrbis|pumpkin|k\xFCrbis,kuerbis,pumpkin,squash\nsweetpotato|S\xFC\xDFkartoffel|sweet potato|s\xFC\xDFkartoffel,s\xFCsskartoffel,sweet potato\napple|\xC4pfel|apples|apfel,\xE4pfel,apple\nbanana|Bananen|bananas|banane,banana\nlemon|Zitrone|lemon|zitrone,lemon,limette,lime,zitronensaft,lemon juice,limettensaft\nberries|Beeren|berries|beere,berry,erdbeer,himbeer,heidelbeer,strawberr,raspberr,blueberr,himbeeren,brombeer,johannisbeer,cranberr,blackberr,beerenmischung,mixed berries,raspberry\negg|Eier|eggs|ei,eier,egg,eggs\nmilk|Milch|milk|milch,milk,buttermilch,vollmilch,milchdrink,buttermilk,whole milk\ncream|Sahne|cream|sahne,rahm,cream,schmand,cr\xE8me,obers,cr\xE8me fra\xEEche,creme fraiche,sauerrahm,saurer halbrahm,haferrahm,hafer cuisine,soja cuisine,soya cuisine,kochcreme,sour cream,cooking cream,oat cream,halbrahm,vollrahm,saucenhalbrahm\nbutter|Butter|butter|butter,margarine,vegane butter,plant butter\ncheese|K\xE4se|cheese|k\xE4se,kaese,cheese,gouda,emmentaler,cheddar,bergk\xE4se,gruy\xE8re,gruyere,appenzeller,raclette,tilsiter,vacherin,t\xEAte de moine,frischk\xE4se,frischkaese,h\xFCttenk\xE4se,cottage,ziegenk\xE4se,goat cheese,cream cheese,reibk\xE4se,vegan cheese,veganer k\xE4se,vegane k\xE4se,k\xE4sealternative,fondue,schmelzk\xE4se,mozzarella vegan,emmental\nparmesan|Parmesan|parmesan|parmesan,grana,pecorino,sbrinz\nmozzarella|Mozzarella|mozzarella|mozzarella,burrata\nfeta|Feta|feta|feta,schafsk\xE4se,hirtenk\xE4se\nyogurt|Joghurt|yogurt|joghurt,jogurt,yogurt,yoghurt,kefir,tzatziki,sojajoghurt,kokosjoghurt,soy yogurt,coconut yogurt,greek yogurt,griechischer\ntofu|Tofu|tofu|tofu,tempeh,r\xE4uchertofu,seidentofu,silken,smoked tofu\nchicken|H\xE4hnchen|chicken|h\xE4hnchen,haehnchen,huhn,poulet,chicken,h\xFChnchen,pute,turkey\nbeef|Rindfleisch|beef|rind,beef,steak\nmince|Hackfleisch|minced meat|hackfleisch,gehacktes,hack,mince,ground beef,faschiert\npork|Schweinefleisch|pork|schwein,pork,kotelett,schnitzel\nbacon|Speck|bacon|speck,bacon,pancetta,schinken,ham\nsausage|W\xFCrstchen|sausages|wurst,w\xFCrst,sausage,chorizo,salami\nfish|Fisch|fish|fisch,fish,lachs,salmon,kabeljau,cod,forelle,thunfisch,tuna\nshrimp|Garnelen|shrimp|garnele,shrimp,prawn,crevette\npasta|Nudeln|pasta|nudel,pasta,spaghetti,penne,fusilli,tagliatelle,maccheroni,h\xF6rnli,teigwaren,makkaroni,farfalle,lasagne,ravioli,tortellini,cannelloni,rigatoni,orecchiette,vollkornspaghetti,lasagnebl\xE4tter,lasagna,macaroni\nrice|Reis|rice|reis,rice,risotto,jasminreis,vollkornreis,parboiled,milchreis,sushireis,wildreis\nnoodles|Asia-Nudeln|noodles|mie,udon,soba,ramen,glasnudel,reisnudel,noodle,mie-nudel,mienudel,rice noodle,glass noodle,udon noodle,udon-nudel\nbread|Brot|bread|brot,bread,toast,baguette,br\xF6tchen,zopf,semmel,weggli,gipfeli,pita,naan,fladenbrot,kn\xE4ckebrot,knaeckebrot,cracker,zwieback,grissini,bagel,tortilla chips,paniermehl,breadcrumb,flatbread,crispbread,toastbrot,striezel,croissant,kipferl\ntortilla|Tortillas|tortillas|tortilla,wrap\nflour|Mehl|flour|mehl,flour,maizena,maisst\xE4rke,st\xE4rke,dinkelmehl,vollkornmehl,cornstarch,starch,spelt flour,wholemeal flour\noats|Haferflocken|oats|hafer,oat,oats,oat flakes,rolled oats,haferflocken\ncouscous|Couscous|couscous|couscous\ncoconutmilk|Kokosmilch|coconut milk|kokosmilch,coconut milk,kokos,kokoscreme,kokosrahm,coconut cream\ntomatocan|Dosentomaten|canned tomatoes|dosentomate,passata,tomatenmark,tomatenp\xFCree,st\xFCckige tomaten,gehackte tomaten,pelati,tomato paste,canned tomato,polpa\nstock|Br\xFChe|stock|br\xFChe,bruehe,fond,bouillon,stock,broth,gem\xFCsesuppe,suppenw\xFCrfel,gem\xFCsebouillon,vegetable stock,stock cube\ncurry|Currypaste/-pulver|curry paste/powder|curry,curry powder,currypulver\nsoy|Sojasauce|soy sauce|soja,soy,teriyaki,tamari,soy sauce\nginger|Ingwer|ginger|ingwer,ginger\nherbs|Kr\xE4uter|herbs|basilikum,petersilie,koriander,schnittlauch,dill,basil,parsley,cilantro,coriander,chive,kr\xE4uter,herb,minze,mint,thymian,rosmarin,thyme,rosemary,oregano,lorbeer,bay leaf,majoran,marjoram,salbei,sage,estragon,tarragon,kerbel,herbes,kr\xE4utermischung,bay lea\nnuts|N\xFCsse|nuts|nuss,n\xFCsse,nut,nuts,mandel,almond,cashew,erdnuss,peanut,walnuss,walnut,haselnuss,hazelnut,pinienkern,pine nut,pistazie,pistachio,sonnenblumenkern,sunflower seed,k\xFCrbiskern,pumpkin seed,leinsamen,linseed,flaxseed,chiasamen,chia,sesam,sesame,tahin,tahini,erdnussbutter,peanut butter,mandelmus,nut butter,macadamia,pecan\nhoney|Honig|honey|honig,honey,ahornsirup,maple,agave,agavendicksaft,birnel,dattelsirup,syrup,sirup\nsugar|Zucker|sugar|zucker,sugar,puderzucker,rohrzucker,icing sugar,cane sugar,brown sugar,rohzucker\nchocolate|Schokolade|chocolate|schoko,chocolate,kakao,cocoa,nougat,schoggi,kakaopulver,cocoa powder,hazelnut spread,nuss-nougat,ovomaltine,choc\nquark|Quark|quark|quark,topfen,magerquark,rahmquark,skyr\npolenta|Polenta|polenta|polenta,maisgriess,maisgrie\xDF,bramata\nquinoa|Quinoa|quinoa|quinoa\nbulgur|Bulgur|bulgur|bulgur\nfennel|Fenchel|fennel|fenchel,fennel\ncelery|Sellerie|celery|sellerie,stangensellerie,knollensellerie,celery,celeriac\nbeetroot|Randen|beetroot|randen,rande,rote bete,rote beete,rote r\xFCbe,beetroot,beet\nkohlrabi|Kohlrabi|kohlrabi|kohlrabi\nradish|Radieschen|radishes|radieschen,radiesli,rettich,radish\nasparagus|Spargel|asparagus|spargel,asparagus\nspringonion|Fr\xFChlingszwiebeln|spring onions|fr\xFChlingszwiebel,lauchzwiebel,spring onion,scallion\nchili|Chili|chili|chili,chilischote,peperoncini,jalape\xF1o,jalapeno\nolives|Oliven|olives|olive,oliven\npesto|Pesto|pesto|pesto\nmustard|Senf|mustard|senf,mustard,moutarde,dijon\npuffpastry|Bl\xE4tterteig|puff pastry|bl\xE4tterteig,puff pastry\nshortcrust|Kuchenteig|shortcrust pastry|kuchenteig,m\xFCrbeteig,m\xFCrbteig,w\xE4henteig,shortcrust,pie crust,strudelteig,strudel pastry\npizzadough|Pizzateig|pizza dough|pizzateig,pizza dough,flammkuchenteig,flammkuchen,tarte flamb\xE9e\ngnocchi|Gnocchi|gnocchi|gnocchi\nspaetzle|Sp\xE4tzli|sp\xE4tzle|sp\xE4tzli,sp\xE4tzle,kn\xF6pfli,nockerl,spaetzle,kn\xF6pfle\nricotta|Ricotta|ricotta|ricotta\nmascarpone|Mascarpone|mascarpone|mascarpone\nhalloumi|Halloumi|halloumi|halloumi,grillk\xE4se,bratk\xE4se,paneer\nplantmilk|Haferdrink|plant milk|hafermilch,haferdrink,sojamilch,sojadrink,mandelmilch,mandeldrink,oat milk,soy milk,almond milk,pflanzendrink,reisdrink,rice drink,kokosdrink,coconut drink,erbsendrink,pea drink,oat drink,soy drink,almond drink\nmeatalt|Fleischersatz|meat substitute|fleischersatz,vegi-hack,veganes hack,vegan hack,vegi hack,vegan mince,plant-based mince,veggie mince,vegi-geschnetzeltes,veganes geschnetzeltes,vegan strips,sojaschnetzel,soja-schnetzel,soy chunks,textured soy,seitan,quorn,vegi-poulet,vegan chicken,plant-based chicken,vegi-burger,veggie burger,vegan burger,burger patty,vegi-nuggets,vegan nuggets,veggie nuggets,vegi-w\xFCrst,vegane w\xFCrst,vegan sausage,veggie sausage,vegi-cervelat,vegi-schnitzel,vegan schnitzel,veggie schnitzel,vegi-pl\xE4tzli,meat substitute,meat alternative,planted,veganes faschiert,vegane h\xE4hnchen,veggie-burger,veggie-nuggets,vegane schnitzel\nfalafel|Falafel|falafel|falafel\nvegmix|Gem\xFCsemischung|mixed vegetables|gem\xFCsemischung,gemuesemischung,wokgem\xFCse,wok vegetables,tiefk\xFChlgem\xFCse,suppengem\xFCse,gem\xFCsemix,mixed vegetables,frozen vegetables,stir-fry vegetables,soup vegetables,erbsli & r\xFCebli,erbsen & m\xF6hren,erbsen und karotten,peas & carrots,buttergem\xFCse,ratatouille,erbsen & karotten\nfruit|Fr\xFCchte|fruit|birne,orange,mandarine,clementine,traube,kiwi,mango,ananas,kirsche,kirschen,pfirsich,nektarine,aprikose,melone,zwetschge,pflaume,feige,granatapfel,rosine,dattel,trockenfr\xFCchte,pear,grape,pineapple,cherries,peach,nectarine,apricot,melon,plum,fig,pomegranate,raisin,date,dried fruit,fruchtsalat,fruit salad,orangensaft,orange juice,mandarin,marille,zwetschke\nrootveg|Wurzelgem\xFCse|root vegetables|pastinake,petersilienwurzel,topinambur,schwarzwurzel,parsnip,parsley root,jerusalem artichoke,salsify,steckr\xFCbe,rutabaga\nartichoke|Artischocken|artichokes|artischocke,artichoke\npickles|Essiggurken|pickles|essiggurke,cornichon,gew\xFCrzgurke,kapern,caper,pickle,mixed pickles,silberzwiebel,gurkerl\njam|Konfit\xFCre|jam|konfit\xFCre,konfituere,marmelade,gelee,jam,jelly,fruchtaufstrich,fruit spread,apfelmus,apple sauce,applesauce,compote,kompott\nketchup|Ketchup|ketchup|ketchup\nmayo|Mayonnaise|mayonnaise|mayonnaise,mayo,aioli,salatsauce,salad dressing,dressing,remoulade\nvinegar|Essig|vinegar|essig,vinegar,balsamico,balsamic,aceto,apfelessig,cider vinegar\noil|\xD6l|oil|oliven\xF6l,raps\xF6l,sonnenblumen\xF6l,sesam\xF6l,kokos\xF6l,brat\xF6l,olive oil,rapeseed oil,sunflower oil,sesame oil,coconut oil,cooking oil,speise\xF6l\nspices|Gew\xFCrze|spices|gew\xFCrz,gewuerz,paprikapulver,paprika edels\xFCss,kreuzk\xFCmmel,zimt,muskat,kurkuma,ingwerpulver,chiliflocken,cayenne,salz,pfeffer,kardamom,nelken,garam masala,spice,cumin,cinnamon,nutmeg,turmeric,salt,black pepper,chili flakes,paprika powder,smoked paprika,w\xFCrzmischung,seasoning,aromat\nbaking|Backzutaten|baking ingredients|backpulver,hefe,trockenhefe,vanillezucker,vanille,natron,gelatine,agar,baking powder,yeast,vanilla,baking soda\nmuesli|M\xFCesli|muesli|m\xFCesli,muesli,m\xFCsli,granola,cornflakes,knusperm\xFCesli,bircherm\xFCesli,bircher,crunchy,cereal\nreadymeal|Fertiggericht|ready meal|fertiggericht,tiefk\xFChlpizza,fertigpizza,frozen pizza,pizza margherita,fr\xFChlingsrolle,spring roll,gem\xFCsecurry fertig,ready meal,frozen meal,fertigsuppe,instant soup,instant noodles,quiche,frozen lasagne,gem\xFCse-lasagne fertig');
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(element)) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    var p = split(item, charArrayOf([_Char___init__impl__6a9atx(124)]));
    var tmp_0 = p.p(0);
    var tmp_1 = p.p(1);
    var tmp_2 = p.p(2);
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(p.p(3), charArrayOf([_Char___init__impl__6a9atx(44)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_0 = _iterator__ex2g4s_1.k();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$5 = toString_1(trim(isCharSequence(item_0) ? item_0 : THROW_CCE()));
      destination_1.g(tmp$ret$5);
    }
    var tmp$ret$8 = new Item_0(tmp_0, tmp_1, tmp_2, destination_1);
    destination_0.g(tmp$ret$8);
  }
  // Inline function 'kotlin.collections.associateBy' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(destination_0, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination_2 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_2 = destination_0.i();
  while (_iterator__ex2g4s_2.j()) {
    var element_0 = _iterator__ex2g4s_2.k();
    var tmp$ret$11 = element_0.xf_1;
    destination_2.p3(tmp$ret$11, element_0);
  }
  tmp.ad_1 = destination_2;
  this.bd_1 = mapOf([to(Region_CH_getInstance(), mapOf([to('carrot', 'R\xFCebli'), to('pepper', 'Peperoni'), to('zucchini', 'Zucchetti'), to('cream', 'Rahm'), to('stock', 'Bouillon'), to('tomatocan', 'Pelati'), to('broccoli', 'Broccoli'), to('spaetzle', 'Sp\xE4tzli'), to('shortcrust', 'Kuchenteig'), to('beetroot', 'Randen'), to('radish', 'Radiesli'), to('lettuce', 'Salat')])), to(Region_AT_getInstance(), mapOf([to('tomato', 'Paradeiser'), to('potato', 'Erd\xE4pfel'), to('cauliflower', 'Karfiol'), to('eggplant', 'Melanzani'), to('cream', 'Schlagobers'), to('quark', 'Topfen'), to('beetroot', 'Rote R\xFCben'), to('cabbage', 'Kraut'), to('spaetzle', 'Nockerl'), to('shortcrust', 'M\xFCrbteig'), to('beans', 'Fisolen'), to('stock', 'Suppe')])), to(Region_DE_getInstance(), mapOf([to('beetroot', 'Rote Bete'), to('spaetzle', 'Sp\xE4tzle'), to('shortcrust', 'M\xFCrbeteig')]))]);
}
protoOf(RecipeBook).bg = function (name, minWord) {
  var tmp0_safe_receiver = Pantry_getInstance().wf(name);
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.yc_1;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.takeIf' call
    var tmp;
    if (!(tmp1_safe_receiver === '-')) {
      tmp = tmp1_safe_receiver;
    } else {
      tmp = null;
    }
    return tmp;
  }
  var tmp2_safe_receiver = FoodLexicon_getInstance().ed(name);
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp2_safe_receiver.cb_1;
  }
  return this.cg(name, minWord);
};
protoOf(RecipeBook).vf = function (name, minWord, $super) {
  minWord = minWord === VOID ? 0 : minWord;
  return $super === VOID ? this.bg(name, minWord) : $super.bg.call(this, name, minWord);
};
protoOf(RecipeBook).cg = function (name, minWord) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var n = name.toLowerCase();
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = this.ad_1.u1();
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.map' call
    var this_0 = element.ag_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var tmp$ret$2 = to(item, element.xf_1);
      destination_0.g(tmp$ret$2);
    }
    var list = destination_0;
    addAll(destination, list);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = destination.i();
  while (_iterator__ex2g4s_1.j()) {
    var element_0 = _iterator__ex2g4s_1.k();
    var w = element_0.e9();
    if (w.length >= minWord) {
      destination_1.g(element_0);
    }
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_2 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_2 = destination_1.i();
  while (_iterator__ex2g4s_2.j()) {
    var element_1 = _iterator__ex2g4s_2.k();
    var w_0 = element_1.e9();
    var tmp;
    if (w_0.length <= 3) {
      var tmp0_0 = split(n, charArrayOf([_Char___init__impl__6a9atx(32), _Char___init__impl__6a9atx(45)]));
      var tmp$ret$11;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0_0, Collection)) {
          tmp_0 = tmp0_0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$11 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s_3 = tmp0_0.i();
        while (_iterator__ex2g4s_3.j()) {
          var element_2 = _iterator__ex2g4s_3.k();
          if (element_2 === w_0) {
            tmp$ret$11 = true;
            break $l$block_0;
          }
        }
        tmp$ret$11 = false;
      }
      tmp = tmp$ret$11;
    } else {
      tmp = contains_1(n, w_0);
    }
    if (tmp) {
      destination_2.g(element_1);
    }
  }
  var tmp$ret$16;
  $l$block_2: {
    // Inline function 'kotlin.collections.maxByOrNull' call
    var iterator = destination_2.i();
    if (!iterator.j()) {
      tmp$ret$16 = null;
      break $l$block_2;
    }
    var maxElem = iterator.k();
    if (!iterator.j()) {
      tmp$ret$16 = maxElem;
      break $l$block_2;
    }
    var maxValue = maxElem.c9_1.length;
    do {
      var e = iterator.k();
      var v = e.c9_1.length;
      if (compareTo(maxValue, v) < 0) {
        maxElem = e;
        maxValue = v;
      }
    }
     while (iterator.j());
    tmp$ret$16 = maxElem;
  }
  var tmp0_safe_receiver = tmp$ret$16;
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d9_1;
};
protoOf(RecipeBook).cd = function (name, minWord, $super) {
  minWord = minWord === VOID ? 0 : minWord;
  return $super === VOID ? this.cg(name, minWord) : $super.cg.call(this, name, minWord);
};
protoOf(RecipeBook).dg = function (key, german) {
  if (!german) {
    var tmp0_safe_receiver = this.ad_1.t1(key);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.zf_1;
    return tmp1_elvis_lhs == null ? key : tmp1_elvis_lhs;
  }
  var tmp2_safe_receiver = this.bd_1.t1(this.zc_1);
  var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.t1(key);
  var tmp;
  if (tmp3_elvis_lhs == null) {
    var tmp4_safe_receiver = this.ad_1.t1(key);
    tmp = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.yf_1;
  } else {
    tmp = tmp3_elvis_lhs;
  }
  var tmp5_elvis_lhs = tmp;
  var name = tmp5_elvis_lhs == null ? key : tmp5_elvis_lhs;
  return this.eg(name);
};
protoOf(RecipeBook).eg = function (text) {
  return this.zc_1.equals(Region_CH_getInstance()) ? replace(text, '\xDF', 'ss') : text;
};
var RecipeBook_instance;
function RecipeBook_getInstance() {
  if (RecipeBook_instance == null)
    new RecipeBook();
  return RecipeBook_instance;
}
function get_resources() {
  _init_properties_Shim_kt__t2kpjt();
  return resources;
}
var resources;
function setResource(name, text) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.set' call
  get_resources().p3(name, text);
}
function understand(text) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.let' call
  var r = FoodListener_getInstance().mf(text, true, Region_CH_getInstance());
  // Inline function 'kotlin.collections.map' call
  var this_0 = r.vd_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = 'have|' + item.cf_1 + '|' + item.df_1;
    destination.g(tmp$ret$0);
  }
  var tmp = destination;
  // Inline function 'kotlin.collections.map' call
  var this_1 = r.wd_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_0 = this_1.i();
  while (_iterator__ex2g4s_0.j()) {
    var item_0 = _iterator__ex2g4s_0.k();
    var tmp$ret$3 = 'gone|' + item_0;
    destination_0.g(tmp$ret$3);
  }
  var tmp_0 = plus(tmp, destination_0);
  // Inline function 'kotlin.collections.map' call
  var this_2 = r.xd_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_1 = this_2.i();
  while (_iterator__ex2g4s_1.j()) {
    var item_1 = _iterator__ex2g4s_1.k();
    var tmp$ret$6 = 'buy|' + item_1;
    destination_1.g(tmp$ret$6);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_3 = plus(tmp_0, destination_1);
  return copyToArray(this_3);
}
function foodLabel(key) {
  _init_properties_Shim_kt__t2kpjt();
  return RecipeBook_getInstance().dg(key, true);
}
function foodName(name) {
  _init_properties_Shim_kt__t2kpjt();
  var tmp0_safe_receiver = FoodLexicon_getInstance().ed(name);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.hb(true, Region_CH_getInstance());
}
function resource(name) {
  _init_properties_Shim_kt__t2kpjt();
  return getValue(get_resources(), name);
}
function Math_0() {
}
protoOf(Math_0).ue = function (v) {
  return round(v);
};
protoOf(Math_0).te = function (v) {
  // Inline function 'kotlin.math.floor' call
  var x = v + 0.5;
  var tmp$ret$0 = Math.floor(x);
  return numberToLong(tmp$ret$0);
};
var Math_instance;
function Math_getInstance() {
  return Math_instance;
}
function putIfAbsent(_this__u8e3s4, k, v) {
  _init_properties_Shim_kt__t2kpjt();
  var old = _this__u8e3s4.t1(k);
  if (old == null) {
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.p3(k, v);
  }
  return old;
}
function Ingredient(name, amount, expires) {
  amount = amount === VOID ? '' : amount;
  expires = expires === VOID ? '' : expires;
  this.cf_1 = name;
  this.df_1 = amount;
  this.ef_1 = expires;
}
protoOf(Ingredient).fg = function (name, amount, expires) {
  return new Ingredient(name, amount, expires);
};
protoOf(Ingredient).lf = function (name, amount, expires, $super) {
  name = name === VOID ? this.cf_1 : name;
  amount = amount === VOID ? this.df_1 : amount;
  expires = expires === VOID ? this.ef_1 : expires;
  return $super === VOID ? this.fg(name, amount, expires) : $super.fg.call(this, name, amount, expires);
};
protoOf(Ingredient).toString = function () {
  return 'Ingredient(name=' + this.cf_1 + ', amount=' + this.df_1 + ', expires=' + this.ef_1 + ')';
};
protoOf(Ingredient).hashCode = function () {
  var result = getStringHashCode(this.cf_1);
  result = imul_0(result, 31) + getStringHashCode(this.df_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ef_1) | 0;
  return result;
};
protoOf(Ingredient).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Ingredient))
    return false;
  if (!(this.cf_1 === other.cf_1))
    return false;
  if (!(this.df_1 === other.df_1))
    return false;
  if (!(this.ef_1 === other.ef_1))
    return false;
  return true;
};
var properties_initialized_Shim_kt_xy0knv;
function _init_properties_Shim_kt__t2kpjt() {
  if (!properties_initialized_Shim_kt_xy0knv) {
    properties_initialized_Shim_kt_xy0knv = true;
    resources = HashMap_init_$Create$();
  }
}
function germanBelow1000($this, w) {
  var h = indexOf_1(w, 'hundert');
  if (h >= 0) {
    var head = substring(w, 0, h);
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(head) === 0) {
      tmp = 1;
    } else {
      var tmp0_safe_receiver = $this.gf_1.t1(head);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.takeIf' call
        var tmp_1;
        if (1 <= tmp0_safe_receiver ? tmp0_safe_receiver <= 9 : false) {
          tmp_1 = tmp0_safe_receiver;
        } else {
          tmp_1 = null;
        }
        tmp_0 = tmp_1;
      }
      var tmp1_elvis_lhs = tmp_0;
      var tmp_2;
      if (tmp1_elvis_lhs == null) {
        return null;
      } else {
        tmp_2 = tmp1_elvis_lhs;
      }
      tmp = tmp_2;
    }
    var mult = tmp;
    var tail = substring_0(w, h + 7 | 0);
    var tmp_3;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(tail) === 0) {
      tmp_3 = 0;
    } else {
      var tmp2_elvis_lhs = germanBelow100($this, removePrefix(tail, 'und'));
      var tmp_4;
      if (tmp2_elvis_lhs == null) {
        return null;
      } else {
        tmp_4 = tmp2_elvis_lhs;
      }
      tmp_3 = tmp_4;
    }
    var rest = tmp_3;
    return imul_0(mult, 100) + rest | 0;
  }
  return germanBelow100($this, w);
}
function germanBelow100($this, w) {
  var tmp0_safe_receiver = $this.gf_1.t1(w);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  var tmp1_safe_receiver = $this.hf_1.t1(w);
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp1_safe_receiver;
  }
  var u = indexOf_1(w, 'und');
  if (u > 0) {
    var tmp2_safe_receiver = $this.gf_1.t1(substring(w, 0, u));
    var tmp;
    if (tmp2_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (1 <= tmp2_safe_receiver ? tmp2_safe_receiver <= 9 : false) {
        tmp_0 = tmp2_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp3_elvis_lhs = tmp;
    var tmp_1;
    if (tmp3_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp3_elvis_lhs;
    }
    var unit = tmp_1;
    var tmp4_elvis_lhs = $this.hf_1.t1(substring_0(w, u + 3 | 0));
    var tmp_2;
    if (tmp4_elvis_lhs == null) {
      return null;
    } else {
      tmp_2 = tmp4_elvis_lhs;
    }
    var tens = tmp_2;
    return tens + unit | 0;
  }
  return null;
}
function SpokenNumbers() {
  SpokenNumbers_instance = this;
  this.gf_1 = mapOf([to('null', 0), to('eins', 1), to('ein', 1), to('eine', 1), to('zwei', 2), to('drei', 3), to('vier', 4), to('f\xFCnf', 5), to('sechs', 6), to('sieben', 7), to('acht', 8), to('neun', 9), to('zehn', 10), to('elf', 11), to('zw\xF6lf', 12), to('dreizehn', 13), to('vierzehn', 14), to('f\xFCnfzehn', 15), to('sechzehn', 16), to('siebzehn', 17), to('achtzehn', 18), to('neunzehn', 19)]);
  this.hf_1 = mapOf([to('zwanzig', 20), to('drei\xDFig', 30), to('dreissig', 30), to('vierzig', 40), to('f\xFCnfzig', 50), to('sechzig', 60), to('siebzig', 70), to('achtzig', 80), to('neunzig', 90)]);
  this.if_1 = mapOf([to('zero', 0), to('one', 1), to('two', 2), to('three', 3), to('four', 4), to('five', 5), to('six', 6), to('seven', 7), to('eight', 8), to('nine', 9), to('ten', 10), to('eleven', 11), to('twelve', 12), to('thirteen', 13), to('fourteen', 14), to('fifteen', 15), to('sixteen', 16), to('seventeen', 17), to('eighteen', 18), to('nineteen', 19), to('twenty', 20), to('thirty', 30), to('forty', 40), to('fifty', 50), to('sixty', 60), to('seventy', 70), to('eighty', 80), to('ninety', 90)]);
}
protoOf(SpokenNumbers).gg = function (w) {
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(w) === 0)
    return null;
  var t = indexOf_1(w, 'tausend');
  if (t >= 0) {
    var head = substring(w, 0, t);
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(head) === 0) {
      tmp = 1;
    } else {
      var tmp0_elvis_lhs = germanBelow1000(this, head);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        return null;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      tmp = tmp_0;
    }
    var mult = tmp;
    var tail = substring_0(w, t + 7 | 0);
    var tmp_1;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(tail) === 0) {
      tmp_1 = 0;
    } else {
      var tmp1_elvis_lhs = germanBelow1000(this, tail);
      var tmp_2;
      if (tmp1_elvis_lhs == null) {
        return null;
      } else {
        tmp_2 = tmp1_elvis_lhs;
      }
      tmp_1 = tmp_2;
    }
    var rest = tmp_1;
    return imul_0(mult, 1000) + rest | 0;
  }
  return germanBelow1000(this, w);
};
protoOf(SpokenNumbers).jf = function (text) {
  // Inline function 'kotlin.text.trim' call
  var tmp0 = toString_1(trim(isCharSequence(text) ? text : THROW_CCE()));
  // Inline function 'kotlin.text.split' call
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = Regex_init_$Create$('\\s+').t7(tmp0, 0);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0_0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(element) > 0) {
      destination.g(element);
    }
  }
  var words = destination;
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  var i = 0;
  $l$loop_0: while (i < words.l()) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var w = words.p(i).toLowerCase();
    var j = i;
    var total = 0;
    var current = 0;
    var any = false;
    $l$loop: while (j < words.l()) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var x = words.p(j).toLowerCase();
      var small = this.if_1.t1(x);
      if (!(small == null)) {
        current = current + small | 0;
        any = true;
      } else {
        if (x === 'hundred' && (any || j > i)) {
          // Inline function 'kotlin.comparisons.maxOf' call
          var a = current;
          var tmp$ret$11 = Math.max(a, 1);
          current = imul_0(tmp$ret$11, 100);
          any = true;
        } else {
          if (x === 'thousand' && (any || j > i)) {
            var tmp = total;
            // Inline function 'kotlin.comparisons.maxOf' call
            var a_0 = current;
            var tmp$ret$12 = Math.max(a_0, 1);
            total = tmp + imul_0(tmp$ret$12, 1000) | 0;
            current = 0;
            any = true;
          } else {
            var tmp_0;
            if (x === 'and' && any && (j + 1 | 0) < words.l()) {
              // Inline function 'kotlin.text.lowercase' call
              // Inline function 'kotlin.js.asDynamic' call
              var tmp$ret$14 = words.p(j + 1 | 0).toLowerCase();
              tmp_0 = this.if_1.r1(tmp$ret$14);
            } else {
              tmp_0 = false;
            }
            if (!tmp_0) {
              var tmp_1;
              if ((x === 'a' || x === 'an') && j === i && (j + 1 | 0) < words.l()) {
                var tmp_2 = setOf_0(['hundred', 'thousand']);
                // Inline function 'kotlin.text.lowercase' call
                // Inline function 'kotlin.js.asDynamic' call
                var tmp$ret$16 = words.p(j + 1 | 0).toLowerCase();
                tmp_1 = tmp_2.s(tmp$ret$16);
              } else {
                tmp_1 = false;
              }
              if (!tmp_1) {
                break $l$loop;
              }
            }
          }
        }
      }
      j = j + 1 | 0;
    }
    if (any && j > i) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = (total + current | 0).toString();
      out.g(element_0);
      i = j;
      continue $l$loop_0;
    }
    var de = setOf_0(['ein', 'eine', 'einen', 'einem', 'einer']).s(w) ? null : this.gg(w);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = !(de == null) ? de.toString() : words.p(i);
    out.g(element_1);
    i = i + 1 | 0;
  }
  return joinToString_0(out, ' ');
};
var SpokenNumbers_instance;
function SpokenNumbers_getInstance() {
  if (SpokenNumbers_instance == null)
    new SpokenNumbers();
  return SpokenNumbers_instance;
}
//region block: post-declaration
protoOf(InternalHashMap).q4 = containsAllEntries;
//endregion
//region block: init
Companion_instance_0 = new Companion_0();
Unit_instance = new Unit();
_stableSortingIsSupported = null;
Companion_instance_3 = new Companion_3();
Companion_instance_5 = new Companion_5();
Companion_instance_6 = new Companion_6();
Companion_instance_7 = new Companion_7();
EmptyIterator_instance = new EmptyIterator();
EmptySequence_instance = new EmptySequence();
Companion_instance_9 = new Companion_9();
State_instance = new State();
UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
Companion_instance_10 = new Companion_10();
Math_instance = new Math_0();
//endregion
//region block: exports
export {
  setResource as setResource,
  understand as understand,
  foodLabel as foodLabel,
  foodName as foodName,
};
//endregion
