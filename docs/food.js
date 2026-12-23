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
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForInterface(MutableIterable, 'MutableIterable');
initMetadataForCompanion(Companion_0);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_1);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Number_0, Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForClass(arrayIterator$1);
initMetadataForObject(Digit, 'Digit');
initMetadataForObject(Letter, 'Letter');
initMetadataForObject(OtherLowercase, 'OtherLowercase');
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
initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, AbstractMutableSet, [KtSet, MutableIterable, Collection, AbstractMutableSet]);
initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [MutableIterable, Collection, AbstractMutableCollection]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, MutableIterable, Collection, AbstractMutableSet]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashMapKeysDefault$iterator$1);
initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault', VOID, AbstractMutableSet);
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
      tmp = m.s();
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
        tmp_0 = this.x6(entry);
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
initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForInterface(KProperty1, 'KProperty1');
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
initMetadataForCompanion(Companion_4);
initMetadataForClass(Regex, 'Regex');
initMetadataForClass(RegexOption, 'RegexOption', VOID, Enum);
initMetadataForClass(MatchGroup, 'MatchGroup');
initMetadataForInterface(MatchNamedGroupCollection, 'MatchNamedGroupCollection', VOID, VOID, [Collection]);
initMetadataForClass(findNext$1$groups$1, VOID, VOID, AbstractCollection, [MatchNamedGroupCollection, AbstractCollection]);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [AbstractCollection, KtList]);
initMetadataForClass(findNext$1$groupValues$1, VOID, VOID, AbstractList);
initMetadataForClass(findNext$1);
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(SubList_0, 'SubList', VOID, AbstractList, [AbstractList, RandomAccess]);
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
initMetadataForCompanion(Companion_5);
initMetadataForClass(AbstractMap$keys$1$iterator$1);
initMetadataForClass(AbstractMap$values$1$iterator$1);
initMetadataForCompanion(Companion_6);
initMetadataForClass(AbstractSet, 'AbstractSet', VOID, AbstractCollection, [AbstractCollection, KtSet]);
initMetadataForClass(AbstractMap$keys$1, VOID, VOID, AbstractSet);
initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
initMetadataForCompanion(Companion_7);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForClass(ArrayAsCollection, 'ArrayAsCollection', VOID, VOID, [Collection]);
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(ReversedListReadOnly$listIterator$1);
initMetadataForClass(ReversedListReadOnly, 'ReversedListReadOnly', VOID, AbstractList);
initMetadataForClass(TransformingSequence$iterator$1);
initMetadataForClass(TransformingSequence, 'TransformingSequence');
initMetadataForClass(FilteringSequence$iterator$1);
initMetadataForClass(FilteringSequence, 'FilteringSequence');
initMetadataForInterface(DropTakeSequence, 'DropTakeSequence');
initMetadataForClass(TakeSequence$iterator$1);
initMetadataForClass(TakeSequence, 'TakeSequence', VOID, VOID, [DropTakeSequence]);
initMetadataForClass(GeneratorSequence$iterator$1);
initMetadataForClass(GeneratorSequence, 'GeneratorSequence');
initMetadataForObject(EmptySequence, 'EmptySequence', VOID, VOID, [DropTakeSequence]);
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForObject(NaturalOrderComparator, 'NaturalOrderComparator', VOID, VOID, [Comparator]);
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, AbstractList]);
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
initMetadataForCompanion(Companion_10);
initMetadataForClass(Failure, 'Failure');
initMetadataForClass(Pair, 'Pair');
initMetadataForClass(Triple, 'Triple');
initMetadataForCompanion(Companion_11);
initMetadataForClass(Appliance, 'Appliance', VOID, Enum);
initMetadataForCompanion(Companion_12);
initMetadataForClass(LocalDate, 'LocalDate', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_13);
initMetadataForClass(DayOfWeek, 'DayOfWeek');
initMetadataForCompanion(Companion_14);
initMetadataForClass(YearMonth, 'YearMonth');
initMetadataForObject(DAYS, 'DAYS');
initMetadataForObject(TemporalAdjusters, 'TemporalAdjusters');
initMetadataForObject(DietGuard, 'DietGuard');
initMetadataForClass(Speech, 'Speech');
initMetadataForClass(Said, 'Said');
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_4, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(Expiry, 'Expiry');
initMetadataForCompanion(Companion_15);
initMetadataForClass(FoodKind, 'FoodKind', VOID, Enum);
initMetadataForClass(Entry_0, 'Entry');
initMetadataForClass(How, 'How', VOID, Enum);
initMetadataForClass(Match, 'Match');
initMetadataForClass(Term, 'Term');
initMetadataForClass(Near, 'Near');
initMetadataForClass(Learned, 'Learned');
initMetadataForClass(sam$kotlin_Comparator$0_5, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(FoodLexicon, 'FoodLexicon');
initMetadataForClass(Kind, 'Kind', VOID, Enum);
initMetadataForClass(Mark, 'Mark');
initMetadataForClass(State_0, 'State', VOID, Enum);
initMetadataForClass(Heard, 'Heard');
initMetadataForClass(Reading, 'Reading', Reading);
initMetadataForClass(Found, 'Found');
initMetadataForClass(sam$kotlin_Comparator$0_6, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(FoodListener, 'FoodListener');
initMetadataForClass(Due, 'Due');
initMetadataForObject(Freshness, 'Freshness');
initMetadataForClass(IngredientLine, 'IngredientLine');
initMetadataForClass(Stem, 'Stem');
initMetadataForClass(Entry_1, 'Entry');
initMetadataForClass(Tok, 'Tok');
initMetadataForClass(State_1, 'State', VOID, Enum);
initMetadataForClass(Check, 'Check');
initMetadataForClass(Indexed, 'Indexed');
initMetadataForClass(IngredientList$build$Acc, 'Acc');
initMetadataForObject(IngredientList, 'IngredientList');
initMetadataForClass(Words, 'Words');
initMetadataForClass(sam$kotlin_Comparator$0_7, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(Lang, 'Lang');
initMetadataForObject(OpenLife, 'OpenLife');
initMetadataForObject(PackageReader, 'PackageReader');
initMetadataForClass(Item, 'Item');
initMetadataForClass(Piece, 'Piece');
initMetadataForClass(sam$kotlin_Comparator$0_8, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(ReceiptReader$read$Raw, 'Raw');
initMetadataForObject(ReceiptReader, 'ReceiptReader');
initMetadataForObject(LeftoverDays, 'LeftoverDays');
initMetadataForCompanion(Companion_16);
initMetadataForClass(Region, 'Region', VOID, Enum);
initMetadataForClass(Item_0, 'Item');
initMetadataForClass(Shelf, 'Shelf');
initMetadataForObject(Pantry, 'Pantry');
initMetadataForCompanion(Companion_17);
initMetadataForClass(Place, 'Place', VOID, Enum);
initMetadataForClass(Item_1, 'Item');
initMetadataForClass(Entry_2, 'Entry');
initMetadataForObject(RecipeBook, 'RecipeBook');
initMetadataForObject(Math_0, 'Math');
initMetadataForObject(SpokenNumbers, 'SpokenNumbers');
initMetadataForClass(AppLanguage, 'AppLanguage', VOID, Enum);
initMetadataForObject(Amounts, 'Amounts');
initMetadataForCompanion(Companion_18);
initMetadataForClass(Diet, 'Diet', VOID, Enum);
initMetadataForClass(Cuisine, 'Cuisine', VOID, Enum);
initMetadataForClass(Ingredient, 'Ingredient');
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
function contains(_this__u8e3s4, element) {
  return indexOf(_this__u8e3s4, element) >= 0;
}
function toList(_this__u8e3s4) {
  switch (_this__u8e3s4.length) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4[0]);
    default:
      return toMutableList(_this__u8e3s4);
  }
}
function contains_0(_this__u8e3s4, element) {
  return indexOf_0(_this__u8e3s4, element) >= 0;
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
function toMutableList(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(asCollection(_this__u8e3s4));
}
function indexOf_0(_this__u8e3s4, element) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (element === _this__u8e3s4[index]) {
        return index;
      }
    }
     while (inductionVariable <= last);
  return -1;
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
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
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
function getOrNull(_this__u8e3s4, index) {
  return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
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
          tmp_0 = _this__u8e3s4.m(0);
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
function contains_1(_this__u8e3s4, element) {
  if (isInterface(_this__u8e3s4, Collection))
    return _this__u8e3s4.n(element);
  return indexOf_1(_this__u8e3s4, element) >= 0;
}
function getOrNull_0(_this__u8e3s4, index) {
  return (0 <= index ? index < _this__u8e3s4.l() : false) ? _this__u8e3s4.m(index) : null;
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
function toHashSet(_this__u8e3s4) {
  return toCollection_0(_this__u8e3s4, HashSet_init_$Create$_0(mapCapacity(collectionSizeOrDefault(_this__u8e3s4, 12))));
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
      return toList_0(_this__u8e3s4);
    if (n === 1)
      return listOf(first_0(_this__u8e3s4));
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
  return _this__u8e3s4.s() ? null : _this__u8e3s4.m(0);
}
function lastOrNull(_this__u8e3s4) {
  return _this__u8e3s4.s() ? null : _this__u8e3s4.m(_this__u8e3s4.l() - 1 | 0);
}
function last(_this__u8e3s4) {
  if (_this__u8e3s4.s())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.m(get_lastIndex_0(_this__u8e3s4));
}
function drop(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return toList_0(_this__u8e3s4);
  var list;
  if (isInterface(_this__u8e3s4, Collection)) {
    var resultSize = _this__u8e3s4.l() - n | 0;
    if (resultSize <= 0)
      return emptyList();
    if (resultSize === 1)
      return listOf(last_0(_this__u8e3s4));
    list = ArrayList_init_$Create$_0(resultSize);
    if (isInterface(_this__u8e3s4, KtList)) {
      if (isInterface(_this__u8e3s4, RandomAccess)) {
        var inductionVariable = n;
        var last = _this__u8e3s4.l();
        if (inductionVariable < last)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            list.g(_this__u8e3s4.m(index));
          }
           while (inductionVariable < last);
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
function toList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.m(0);
        } else {
          tmp_0 = _this__u8e3s4.i().k();
        }

        tmp = listOf(tmp_0);
        break;
      default:
        tmp = toMutableList_0(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyList(toMutableList_1(_this__u8e3s4));
}
function distinct(_this__u8e3s4) {
  return toList_0(toMutableSet(_this__u8e3s4));
}
function plus_0(_this__u8e3s4, element) {
  var result = ArrayList_init_$Create$_0(_this__u8e3s4.l() + 1 | 0);
  result.r(_this__u8e3s4);
  result.g(element);
  return result;
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.l() <= 1)
      return toList_0(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sortWith(this_0, comparator);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList_1(_this__u8e3s4);
  sortWith_0(this_1, comparator);
  return this_1;
}
function sorted(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.l() <= 1)
      return toList_0(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sort(this_0);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList_1(_this__u8e3s4);
  sort_0(this_1);
  return this_1;
}
function average(_this__u8e3s4) {
  var sum = 0.0;
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    sum = sum + element;
    count = count + 1 | 0;
    checkCountOverflow(count);
  }
  return count === 0 ? NaN : sum / count;
}
function first(_this__u8e3s4) {
  if (_this__u8e3s4.s())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.m(0);
}
function asSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new asSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function takeLast(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  var size = _this__u8e3s4.l();
  if (n >= size)
    return toList_0(_this__u8e3s4);
  if (n === 1)
    return listOf(last(_this__u8e3s4));
  var list = ArrayList_init_$Create$_0(n);
  if (isInterface(_this__u8e3s4, RandomAccess)) {
    var inductionVariable = size - n | 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.g(_this__u8e3s4.m(index));
      }
       while (inductionVariable < size);
  } else {
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = _this__u8e3s4.t(size - n | 0);
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      list.g(item);
    }
  }
  return list;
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
function toCollection_0(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    destination.g(item);
  }
  return destination;
}
function indexOf_1(_this__u8e3s4, element) {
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
function first_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.i();
    if (!iterator.j())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.k();
  }
}
function last_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return last(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.i();
    if (!iterator.j())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var last_0 = iterator.k();
    while (iterator.j())
      last_0 = iterator.k();
    return last_0;
  }
}
function toMutableList_0(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function toMutableList_1(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList_0(_this__u8e3s4);
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function toMutableSet(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  } else {
    tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
  }
  return tmp;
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
function coerceAtLeast(_this__u8e3s4, minimumValue) {
  return compare(_this__u8e3s4, minimumValue) < 0 ? minimumValue : _this__u8e3s4;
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
function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceAtMost_0(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function toList_1(_this__u8e3s4) {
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
function lastOrNull_0(_this__u8e3s4) {
  var iterator = _this__u8e3s4.i();
  if (!iterator.j())
    return null;
  var last = iterator.k();
  while (iterator.j())
    last = iterator.k();
  return last;
}
function map(_this__u8e3s4, transform) {
  return new TransformingSequence(_this__u8e3s4, transform);
}
function filter(_this__u8e3s4, predicate) {
  return new FilteringSequence(_this__u8e3s4, true, predicate);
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
function asIterable(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
}
function asIterable$$inlined$Iterable$1($this_asIterable) {
  this.z_1 = $this_asIterable;
}
protoOf(asIterable$$inlined$Iterable$1).i = function () {
  return this.z_1.i();
};
function plus_1(_this__u8e3s4, elements) {
  var tmp0_safe_receiver = collectionSizeOrNull(elements);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = _this__u8e3s4.l() + tmp0_safe_receiver | 0;
  }
  var tmp1_elvis_lhs = tmp;
  var result = LinkedHashSet_init_$Create$_1(mapCapacity(tmp1_elvis_lhs == null ? imul_0(_this__u8e3s4.l(), 2) : tmp1_elvis_lhs));
  result.r(_this__u8e3s4);
  addAll(result, elements);
  return result;
}
function minus(_this__u8e3s4, elements) {
  var other = convertToListIfNotCollection(elements);
  if (other.s())
    return toSet_0(_this__u8e3s4);
  if (isInterface(other, KtSet)) {
    // Inline function 'kotlin.collections.filterNotTo' call
    var destination = LinkedHashSet_init_$Create$();
    var _iterator__ex2g4s = _this__u8e3s4.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!other.n(element)) {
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
function getOrNull_1(_this__u8e3s4, index) {
  return (0 <= index ? index <= (charSequenceLength(_this__u8e3s4) - 1 | 0) : false) ? charSequenceGet(_this__u8e3s4, index) : null;
}
function last_1(_this__u8e3s4) {
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(_this__u8e3s4) === 0)
    throw NoSuchElementException_init_$Create$_0('Char sequence is empty.');
  return charSequenceGet(_this__u8e3s4, get_lastIndex_1(_this__u8e3s4));
}
function first_1(_this__u8e3s4) {
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(_this__u8e3s4) === 0)
    throw NoSuchElementException_init_$Create$_0('Char sequence is empty.');
  return charSequenceGet(_this__u8e3s4, 0);
}
function dropLast(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return take_1(_this__u8e3s4, coerceAtLeast_0(_this__u8e3s4.length - n | 0, 0));
}
function take_1(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return substring(_this__u8e3s4, 0, coerceAtMost_0(n, _this__u8e3s4.length));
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
function KtSet() {
}
function Entry() {
}
function KtMap() {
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
  this.x1_1 = name;
  this.y1_1 = ordinal;
}
protoOf(Enum).z1 = function (other) {
  return compareTo(this.y1_1, other.y1_1);
};
protoOf(Enum).d = function (other) {
  return this.z1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.x1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_1() {
  Companion_instance_1 = this;
  this.a2_1 = new Long(0, -2147483648);
  this.b2_1 = new Long(-1, 2147483647);
  this.c2_1 = 8;
  this.d2_1 = 64;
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
  this.e2_1 = low;
  this.f2_1 = high;
}
protoOf(Long).g2 = function (other) {
  return compare(this, other);
};
protoOf(Long).d = function (other) {
  return this.g2(other instanceof Long ? other : THROW_CCE());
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
function arrayIterator(array) {
  return new arrayIterator$1(array);
}
function charArrayOf(arr) {
  var tmp0 = 'CharArray';
  // Inline function 'withType' call
  var array = new Uint16Array(arr);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function arrayIterator$1($array) {
  this.j2_1 = $array;
  this.i2_1 = 0;
}
protoOf(arrayIterator$1).j = function () {
  return !(this.i2_1 === this.j2_1.length);
};
protoOf(arrayIterator$1).k = function () {
  var tmp;
  if (!(this.i2_1 === this.j2_1.length)) {
    var _unary__edvuaz = this.i2_1;
    this.i2_1 = _unary__edvuaz + 1 | 0;
    tmp = this.j2_1[_unary__edvuaz];
  } else {
    throw NoSuchElementException_init_$Create$_0('' + this.i2_1);
  }
  return tmp;
};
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
  var a48 = _this__u8e3s4.f2_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.f2_1 & 65535;
  var a16 = _this__u8e3s4.e2_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.e2_1 & 65535;
  var b48 = other.f2_1 >>> 16 | 0;
  var b32 = other.f2_1 & 65535;
  var b16 = other.e2_1 >>> 16 | 0;
  var b00 = other.e2_1 & 65535;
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
  var a48 = _this__u8e3s4.f2_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.f2_1 & 65535;
  var a16 = _this__u8e3s4.e2_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.e2_1 & 65535;
  var b48 = other.f2_1 >>> 16 | 0;
  var b32 = other.f2_1 & 65535;
  var b16 = other.e2_1 >>> 16 | 0;
  var b00 = other.e2_1 & 65535;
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
      return new Long(_this__u8e3s4.e2_1 << numBits_0, _this__u8e3s4.f2_1 << numBits_0 | (_this__u8e3s4.e2_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.e2_1 << (numBits_0 - 32 | 0));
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
      return new Long(_this__u8e3s4.e2_1 >>> numBits_0 | 0 | _this__u8e3s4.f2_1 << (32 - numBits_0 | 0), _this__u8e3s4.f2_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.f2_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.f2_1 >= 0 ? 0 : -1);
    }
  }
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.e2_1, ~_this__u8e3s4.f2_1);
}
function convertToInt(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.e2_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.f2_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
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
  return _this__u8e3s4.f2_1 === other.f2_1 && _this__u8e3s4.e2_1 === other.e2_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.e2_1 ^ l.f2_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.f2_1 < 0;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.f2_1 === 0 && _this__u8e3s4.e2_1 === 0;
}
function isOdd(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return (_this__u8e3s4.e2_1 & 1) === 1;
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
  return _this__u8e3s4.e2_1 >= 0 ? _this__u8e3s4.e2_1 : 4.294967296E9 + _this__u8e3s4.e2_1;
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
function THROW_IAE(msg) {
  throw IllegalArgumentException_init_$Create$_0(msg);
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
function arrayConcat(args) {
  var len = args.length;
  // Inline function 'kotlin.js.unsafeCast' call
  var typed = Array(len);
  var inductionVariable = 0;
  var last = len - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var arr = args[i];
      if (!(!(arr == null) ? isArray(arr) : false)) {
        typed[i] = [].slice.call(arr);
      } else {
        typed[i] = arr;
      }
    }
     while (!(i === last));
  return [].concat.apply([], typed);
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
function sort(_this__u8e3s4) {
  if (_this__u8e3s4.length > 1) {
    sortArray(_this__u8e3s4);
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
function digitToIntImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Digit_getInstance().k2_1, ch);
  var diff = ch - Digit_getInstance().k2_1[index] | 0;
  return diff < 10 ? diff : -1;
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
function Digit() {
  Digit_instance = this;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.k2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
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
function isUpperCaseImpl(_this__u8e3s4) {
  var tmp;
  if (getLetterType(_this__u8e3s4) === 2) {
    tmp = true;
  } else {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(_this__u8e3s4);
    tmp = isOtherUppercase(tmp$ret$0);
  }
  return tmp;
}
function isLowerCaseImpl(_this__u8e3s4) {
  var tmp;
  if (getLetterType(_this__u8e3s4) === 1) {
    tmp = true;
  } else {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(_this__u8e3s4);
    tmp = isOtherLowercase(tmp$ret$0);
  }
  return tmp;
}
function getLetterType(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Letter_getInstance().l2_1, ch);
  var rangeStart = Letter_getInstance().l2_1[index];
  var rangeEnd = (rangeStart + Letter_getInstance().m2_1[index] | 0) - 1 | 0;
  var code = Letter_getInstance().n2_1[index];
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
  this.l2_1 = start;
  var rangeLength = 'aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL';
  this.m2_1 = decodeVarLenBase64(rangeLength, fromBase64, 222);
  var rangeCategory = 'GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB';
  this.n2_1 = decodeVarLenBase64(rangeCategory, fromBase64, 222);
}
var Letter_instance;
function Letter_getInstance() {
  if (Letter_instance == null)
    new Letter();
  return Letter_instance;
}
function isOtherLowercase(_this__u8e3s4) {
  var index = binarySearchRange(OtherLowercase_getInstance().o2_1, _this__u8e3s4);
  return index >= 0 && _this__u8e3s4 < (OtherLowercase_getInstance().o2_1[index] + OtherLowercase_getInstance().p2_1[index] | 0);
}
function OtherLowercase() {
  OtherLowercase_instance = this;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.o2_1 = new Int32Array([170, 186, 688, 704, 736, 837, 890, 7468, 7544, 7579, 8305, 8319, 8336, 8560, 9424, 11388, 42652, 42864, 43000, 43868]);
  var tmp_0 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_0.p2_1 = new Int32Array([1, 1, 9, 2, 5, 1, 1, 63, 1, 37, 1, 1, 13, 16, 26, 2, 2, 1, 2, 4]);
}
var OtherLowercase_instance;
function OtherLowercase_getInstance() {
  if (OtherLowercase_instance == null)
    new OtherLowercase();
  return OtherLowercase_instance;
}
function isOtherUppercase(_this__u8e3s4) {
  return (8544 <= _this__u8e3s4 ? _this__u8e3s4 <= 8559 : false) || (9398 <= _this__u8e3s4 ? _this__u8e3s4 <= 9423 : false);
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
function setOf(element) {
  return hashSetOf([element]);
}
function mapCapacity(expectedSize) {
  return expectedSize;
}
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function checkCountOverflow(count) {
  if (count < 0) {
    throwCountOverflow();
  }
  return count;
}
function sortWith_0(_this__u8e3s4, comparator) {
  collectionsSort(_this__u8e3s4, comparator);
}
function sort_0(_this__u8e3s4) {
  collectionsSort(_this__u8e3s4, naturalOrder());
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
      list.q2(i, array[i]);
    }
     while (inductionVariable < last);
}
function AbstractMutableCollection$removeAll$lambda($elements) {
  return function (it) {
    return $elements.n(it);
  };
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).r = function (elements) {
  this.r2();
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
  this.r2();
  var tmp = isInterface(this, MutableIterable) ? this : THROW_CCE();
  return removeAll(tmp, AbstractMutableCollection$removeAll$lambda(elements));
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).r2 = function () {
};
function IteratorImpl($outer) {
  this.u2_1 = $outer;
  this.s2_1 = 0;
  this.t2_1 = -1;
}
protoOf(IteratorImpl).j = function () {
  return this.s2_1 < this.u2_1.l();
};
protoOf(IteratorImpl).k = function () {
  if (!this.j())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.s2_1;
  this.s2_1 = _unary__edvuaz + 1 | 0;
  tmp.t2_1 = _unary__edvuaz;
  return this.u2_1.m(this.t2_1);
};
protoOf(IteratorImpl).v2 = function () {
  // Inline function 'kotlin.check' call
  if (!!(this.t2_1 === -1)) {
    var message = 'Call next() or previous() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.u2_1.x2(this.t2_1);
  this.s2_1 = this.t2_1;
  this.t2_1 = -1;
};
function ListIteratorImpl($outer, index) {
  this.b3_1 = $outer;
  IteratorImpl.call(this, $outer);
  Companion_instance_5.d3(index, this.b3_1.l());
  this.s2_1 = index;
}
protoOf(ListIteratorImpl).e3 = function () {
  return this.s2_1 > 0;
};
protoOf(ListIteratorImpl).f3 = function () {
  if (!this.e3())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  this.s2_1 = this.s2_1 - 1 | 0;
  tmp.t2_1 = this.s2_1;
  return this.b3_1.m(this.t2_1);
};
function SubList(list, fromIndex, toIndex) {
  AbstractMutableList.call(this);
  this.h3_1 = list;
  this.i3_1 = fromIndex;
  this.j3_1 = 0;
  Companion_instance_5.k3(this.i3_1, toIndex, this.h3_1.l());
  this.j3_1 = toIndex - this.i3_1 | 0;
}
protoOf(SubList).l3 = function (index, element) {
  Companion_instance_5.d3(index, this.j3_1);
  this.h3_1.l3(this.i3_1 + index | 0, element);
  this.j3_1 = this.j3_1 + 1 | 0;
};
protoOf(SubList).m = function (index) {
  Companion_instance_5.m3(index, this.j3_1);
  return this.h3_1.m(this.i3_1 + index | 0);
};
protoOf(SubList).x2 = function (index) {
  Companion_instance_5.m3(index, this.j3_1);
  var result = this.h3_1.x2(this.i3_1 + index | 0);
  this.j3_1 = this.j3_1 - 1 | 0;
  return result;
};
protoOf(SubList).q2 = function (index, element) {
  Companion_instance_5.m3(index, this.j3_1);
  return this.h3_1.q2(this.i3_1 + index | 0, element);
};
protoOf(SubList).l = function () {
  return this.j3_1;
};
protoOf(SubList).r2 = function () {
  return this.h3_1.r2();
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.w2_1 = 0;
}
protoOf(AbstractMutableList).g = function (element) {
  this.r2();
  this.l3(this.l(), element);
  return true;
};
protoOf(AbstractMutableList).i = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).n = function (element) {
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
  return Companion_instance_5.n3(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_5.o3(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.r3_1 = null;
  this.s3_1 = null;
}
protoOf(AbstractMutableMap).t3 = function () {
  return new HashMapKeysDefault(this);
};
protoOf(AbstractMutableMap).u3 = function () {
  return new HashMapValuesDefault(this);
};
protoOf(AbstractMutableMap).u1 = function () {
  var tmp0_elvis_lhs = this.r3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.t3();
    this.r3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).v1 = function () {
  var tmp0_elvis_lhs = this.s3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.u3();
    this.s3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).r2 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_7.z3(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_7.a4(this);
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
  this_0.q_1 = true;
  tmp.b4_1 = this_0;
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
  $this.p_1.length = $this.l() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_5.m3(index, $this.l());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_5.d3(index, $this.l());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_2();
  AbstractMutableList.call(this);
  this.p_1 = array;
  this.q_1 = false;
}
protoOf(ArrayList).l = function () {
  return this.p_1.length;
};
protoOf(ArrayList).m = function (index) {
  var tmp = this.p_1[rangeCheck(this, index)];
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayList).q2 = function (index, element) {
  this.r2();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.p_1[index];
  this.p_1[index] = element;
  var tmp = this_0;
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayList).g = function (element) {
  this.r2();
  // Inline function 'kotlin.js.asDynamic' call
  this.p_1.push(element);
  this.w2_1 = this.w2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).l3 = function (index, element) {
  this.r2();
  // Inline function 'kotlin.js.asDynamic' call
  this.p_1.splice(insertionRangeCheck(this, index), 0, element);
  this.w2_1 = this.w2_1 + 1 | 0;
};
protoOf(ArrayList).r = function (elements) {
  this.r2();
  if (elements.s())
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
    this.p_1[offset + index_0 | 0] = item;
  }
  this.w2_1 = this.w2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).x2 = function (index) {
  this.r2();
  rangeCheck(this, index);
  this.w2_1 = this.w2_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_0(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.p_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.p_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).u = function (element) {
  return indexOf(this.p_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.p_1);
};
protoOf(ArrayList).c4 = function () {
  return [].slice.call(this.p_1);
};
protoOf(ArrayList).toArray = function () {
  return this.c4();
};
protoOf(ArrayList).r2 = function () {
  if (this.q_1)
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
function sortArray(array) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArray$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), naturalOrder());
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
function sortArray$lambda(a, b) {
  return compareTo(a, b);
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.h4_1 = internalMap;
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
protoOf(HashMap).j4 = function () {
  this.h4_1.j4();
};
protoOf(HashMap).r1 = function (key) {
  return this.h4_1.k4(key);
};
protoOf(HashMap).s1 = function (value) {
  return this.h4_1.s1(value);
};
protoOf(HashMap).t3 = function () {
  return new HashMapKeys(this.h4_1);
};
protoOf(HashMap).u3 = function () {
  return new HashMapValues(this.h4_1);
};
protoOf(HashMap).w1 = function () {
  var tmp0_elvis_lhs = this.i4_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.h4_1);
    this.i4_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).t1 = function (key) {
  return this.h4_1.t1(key);
};
protoOf(HashMap).v3 = function (key, value) {
  return this.h4_1.v3(key, value);
};
protoOf(HashMap).l = function () {
  return this.h4_1.l();
};
protoOf(HashMap).l4 = function (from) {
  return this.h4_1.l4(from);
};
function HashMap() {
  this.i4_1 = null;
}
function HashMapKeys(backing) {
  AbstractMutableSet.call(this);
  this.m4_1 = backing;
}
protoOf(HashMapKeys).l = function () {
  return this.m4_1.l();
};
protoOf(HashMapKeys).s = function () {
  return this.m4_1.l() === 0;
};
protoOf(HashMapKeys).n = function (element) {
  return this.m4_1.k4(element);
};
protoOf(HashMapKeys).g = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).r = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).i = function () {
  return this.m4_1.n4();
};
protoOf(HashMapKeys).r2 = function () {
  return this.m4_1.o4();
};
function HashMapValues(backing) {
  AbstractMutableCollection.call(this);
  this.p4_1 = backing;
}
protoOf(HashMapValues).l = function () {
  return this.p4_1.l();
};
protoOf(HashMapValues).s = function () {
  return this.p4_1.l() === 0;
};
protoOf(HashMapValues).q4 = function (element) {
  return this.p4_1.s1(element);
};
protoOf(HashMapValues).n = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.q4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapValues).r4 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).g = function (element) {
  return this.r4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapValues).s4 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).r = function (elements) {
  return this.s4(elements);
};
protoOf(HashMapValues).i = function () {
  return this.p4_1.t4();
};
protoOf(HashMapValues).r2 = function () {
  return this.p4_1.o4();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).i = function () {
  return this.v4_1.w4();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.v4_1 = backing;
}
protoOf(HashMapEntrySetBase).l = function () {
  return this.v4_1.l();
};
protoOf(HashMapEntrySetBase).s = function () {
  return this.v4_1.l() === 0;
};
protoOf(HashMapEntrySetBase).x4 = function (element) {
  return this.v4_1.z4(element);
};
protoOf(HashMapEntrySetBase).n = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.x4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).y4 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).g = function (element) {
  return this.y4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).r = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).o1 = function (elements) {
  return this.v4_1.a5(elements);
};
protoOf(HashMapEntrySetBase).r2 = function () {
  return this.v4_1.o4();
};
function HashMapKeysDefault$iterator$1($entryIterator) {
  this.b5_1 = $entryIterator;
}
protoOf(HashMapKeysDefault$iterator$1).j = function () {
  return this.b5_1.j();
};
protoOf(HashMapKeysDefault$iterator$1).k = function () {
  return this.b5_1.k().p1();
};
protoOf(HashMapKeysDefault$iterator$1).v2 = function () {
  return this.b5_1.v2();
};
function HashMapKeysDefault(backingMap) {
  AbstractMutableSet.call(this);
  this.c5_1 = backingMap;
}
protoOf(HashMapKeysDefault).d5 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
};
protoOf(HashMapKeysDefault).g = function (element) {
  return this.d5((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapKeysDefault).k4 = function (element) {
  return this.c5_1.r1(element);
};
protoOf(HashMapKeysDefault).n = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.k4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapKeysDefault).i = function () {
  var entryIterator = this.c5_1.w1().i();
  return new HashMapKeysDefault$iterator$1(entryIterator);
};
protoOf(HashMapKeysDefault).l = function () {
  return this.c5_1.l();
};
protoOf(HashMapKeysDefault).r2 = function () {
  return this.c5_1.r2();
};
function HashMapValuesDefault$iterator$1($entryIterator) {
  this.e5_1 = $entryIterator;
}
protoOf(HashMapValuesDefault$iterator$1).j = function () {
  return this.e5_1.j();
};
protoOf(HashMapValuesDefault$iterator$1).k = function () {
  return this.e5_1.k().q1();
};
protoOf(HashMapValuesDefault$iterator$1).v2 = function () {
  return this.e5_1.v2();
};
function HashMapValuesDefault(backingMap) {
  AbstractMutableCollection.call(this);
  this.f5_1 = backingMap;
}
protoOf(HashMapValuesDefault).r4 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
};
protoOf(HashMapValuesDefault).g = function (element) {
  return this.r4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapValuesDefault).q4 = function (element) {
  return this.f5_1.s1(element);
};
protoOf(HashMapValuesDefault).n = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.q4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapValuesDefault).i = function () {
  var entryIterator = this.f5_1.w1().i();
  return new HashMapValuesDefault$iterator$1(entryIterator);
};
protoOf(HashMapValuesDefault).l = function () {
  return this.f5_1.l();
};
protoOf(HashMapValuesDefault).r2 = function () {
  return this.f5_1.r2();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.g5_1 = map;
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
    $this.g5_1.v3(element, true);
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
  return this.g5_1.v3(element, true) == null;
};
protoOf(HashSet).n = function (element) {
  return this.g5_1.k4(element);
};
protoOf(HashSet).s = function () {
  return this.g5_1.l() === 0;
};
protoOf(HashSet).i = function () {
  return this.g5_1.n4();
};
protoOf(HashSet).l = function () {
  return this.g5_1.l();
};
function HashSet() {
}
function computeHashSize($this, capacity) {
  return takeHighestOneBit(imul_0(coerceAtLeast_0(capacity, 1), 3));
}
function computeShift($this, hashSize) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return clz32(hashSize) + 1 | 0;
}
function checkForComodification($this) {
  if (!($this.r5_1.o5_1 === $this.t5_1))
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
  return $this.h5_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.k5_1.length;
}
function registerModification($this) {
  $this.o5_1 = $this.o5_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.m5_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.m5_1 | 0;
  var gaps = $this.m5_1 - $this.l() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_5.u5(_get_capacity__a9k9f3($this), minCapacity);
    $this.h5_1 = copyOfUninitializedElements($this.h5_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.i5_1;
    tmp.i5_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.j5_1 = copyOf($this.j5_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_3, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.i5_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.i5_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.n5_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.i5_1;
  while (i < $this.m5_1) {
    var hash = $this.j5_1[i];
    if (hash >= 0) {
      $this.h5_1[j] = $this.h5_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.j5_1[j] = hash;
        $this.k5_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.h5_1, j, $this.m5_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.m5_1);
  }
  $this.m5_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.m5_1 > $this.p5_1) {
    compact($this, false);
  }
  $this.k5_1 = new Int32Array(newHashSize);
  $this.n5_1 = computeShift(Companion_instance_3, newHashSize);
  var i = 0;
  while (i < $this.m5_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.h5_1[i]);
  var probesLeft = $this.l5_1;
  while (true) {
    var index = $this.k5_1[hash_0];
    if (index === 0) {
      $this.k5_1[hash_0] = i + 1 | 0;
      $this.j5_1[i] = hash_0;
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
  var probesLeft = $this.l5_1;
  while (true) {
    var index = $this.k5_1[hash_0];
    if (index === 0)
      return -1;
    if (index > 0 && equals($this.h5_1[index - 1 | 0], key))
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
  var i = $this.m5_1;
  $l$loop: while (true) {
    i = i - 1 | 0;
    if (!(i >= 0)) {
      break $l$loop;
    }
    if ($this.j5_1[i] >= 0 && equals(ensureNotNull($this.i5_1)[i], value))
      return i;
  }
  return -1;
}
function addKey($this, key) {
  $this.o4();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost_0(imul_0($this.l5_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.k5_1[hash_0];
      if (index <= 0) {
        if ($this.m5_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.m5_1;
        $this.m5_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.h5_1[putIndex] = key;
        $this.j5_1[putIndex] = hash_0;
        $this.k5_1[hash_0] = putIndex + 1 | 0;
        $this.p5_1 = $this.p5_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.l5_1)
          $this.l5_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.h5_1[index - 1 | 0], key)) {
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
  resetAt($this.h5_1, index);
  var tmp0_safe_receiver = $this.i5_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetAt(tmp0_safe_receiver, index);
  }
  removeHashAt($this, $this.j5_1[index]);
  $this.j5_1[index] = -1;
  $this.p5_1 = $this.p5_1 - 1 | 0;
  registerModification($this);
}
function removeHashAt($this, removedHash) {
  var hash_0 = removedHash;
  var hole = removedHash;
  var probeDistance = 0;
  var patchAttemptsLeft = coerceAtMost_0(imul_0($this.l5_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
  while (true) {
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    probeDistance = probeDistance + 1 | 0;
    if (probeDistance > $this.l5_1) {
      $this.k5_1[hole] = 0;
      return Unit_instance;
    }
    var index = $this.k5_1[hash_0];
    if (index === 0) {
      $this.k5_1[hole] = 0;
      return Unit_instance;
    }
    if (index < 0) {
      $this.k5_1[hole] = -1;
      hole = hash_0;
      probeDistance = 0;
    } else {
      var otherHash = hash($this, $this.h5_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.k5_1[hole] = index;
        $this.j5_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
    patchAttemptsLeft = patchAttemptsLeft - 1 | 0;
    if (patchAttemptsLeft < 0) {
      $this.k5_1[hole] = -1;
      return Unit_instance;
    }
  }
}
function contentEquals($this, other) {
  return $this.p5_1 === other.l() && $this.a5(other.w1());
}
function putEntry($this, entry) {
  var index = addKey($this, entry.p1());
  var valuesArray = allocateValuesArray($this);
  if (index >= 0) {
    valuesArray[index] = entry.q1();
    return true;
  }
  var oldValue = valuesArray[(-index | 0) - 1 | 0];
  if (!equals(entry.q1(), oldValue)) {
    valuesArray[(-index | 0) - 1 | 0] = entry.q1();
    return true;
  }
  return false;
}
function putAllEntries($this, from) {
  if (from.s())
    return false;
  ensureExtraCapacity($this, from.l());
  var it = from.i();
  var updated = false;
  while (it.j()) {
    if (putEntry($this, it.k()))
      updated = true;
  }
  return updated;
}
function Companion_3() {
  this.v5_1 = -1640531527;
  this.w5_1 = 8;
  this.x5_1 = 2;
  this.y5_1 = -1;
}
var Companion_instance_3;
function Companion_getInstance_3() {
  return Companion_instance_3;
}
function Itr(map) {
  this.z5_1 = map;
  this.a6_1 = 0;
  this.b6_1 = -1;
  this.c6_1 = this.z5_1.o5_1;
  this.d6();
}
protoOf(Itr).d6 = function () {
  while (this.a6_1 < this.z5_1.m5_1 && this.z5_1.j5_1[this.a6_1] < 0) {
    this.a6_1 = this.a6_1 + 1 | 0;
  }
};
protoOf(Itr).j = function () {
  return this.a6_1 < this.z5_1.m5_1;
};
protoOf(Itr).v2 = function () {
  this.e6();
  // Inline function 'kotlin.check' call
  if (!!(this.b6_1 === -1)) {
    var message = 'Call next() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.z5_1.o4();
  removeEntryAt(this.z5_1, this.b6_1);
  this.b6_1 = -1;
  this.c6_1 = this.z5_1.o5_1;
};
protoOf(Itr).e6 = function () {
  if (!(this.z5_1.o5_1 === this.c6_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).k = function () {
  this.e6();
  if (this.a6_1 >= this.z5_1.m5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a6_1;
  this.a6_1 = _unary__edvuaz + 1 | 0;
  tmp.b6_1 = _unary__edvuaz;
  var result = this.z5_1.h5_1[this.b6_1];
  this.d6();
  return result;
};
function ValuesItr(map) {
  Itr.call(this, map);
}
protoOf(ValuesItr).k = function () {
  this.e6();
  if (this.a6_1 >= this.z5_1.m5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a6_1;
  this.a6_1 = _unary__edvuaz + 1 | 0;
  tmp.b6_1 = _unary__edvuaz;
  var result = ensureNotNull(this.z5_1.i5_1)[this.b6_1];
  this.d6();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).k = function () {
  this.e6();
  if (this.a6_1 >= this.z5_1.m5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a6_1;
  this.a6_1 = _unary__edvuaz + 1 | 0;
  tmp.b6_1 = _unary__edvuaz;
  var result = new EntryRef(this.z5_1, this.b6_1);
  this.d6();
  return result;
};
protoOf(EntriesItr).r6 = function () {
  if (this.a6_1 >= this.z5_1.m5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a6_1;
  this.a6_1 = _unary__edvuaz + 1 | 0;
  tmp.b6_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.z5_1.h5_1[this.b6_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.z5_1.i5_1)[this.b6_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.d6();
  return result;
};
protoOf(EntriesItr).s6 = function (sb) {
  if (this.a6_1 >= this.z5_1.m5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a6_1;
  this.a6_1 = _unary__edvuaz + 1 | 0;
  tmp.b6_1 = _unary__edvuaz;
  var key = this.z5_1.h5_1[this.b6_1];
  if (equals(key, this.z5_1))
    sb.v6('(this Map)');
  else
    sb.u6(key);
  sb.w6(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.z5_1.i5_1)[this.b6_1];
  if (equals(value, this.z5_1))
    sb.v6('(this Map)');
  else
    sb.u6(value);
  this.d6();
};
function EntryRef(map, index) {
  this.r5_1 = map;
  this.s5_1 = index;
  this.t5_1 = this.r5_1.o5_1;
}
protoOf(EntryRef).p1 = function () {
  checkForComodification(this);
  return this.r5_1.h5_1[this.s5_1];
};
protoOf(EntryRef).q1 = function () {
  checkForComodification(this);
  return ensureNotNull(this.r5_1.i5_1)[this.s5_1];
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
  this.h5_1 = keysArray;
  this.i5_1 = valuesArray;
  this.j5_1 = presenceArray;
  this.k5_1 = hashArray;
  this.l5_1 = maxProbeDistance;
  this.m5_1 = length;
  this.n5_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
  this.o5_1 = 0;
  this.p5_1 = 0;
  this.q5_1 = false;
}
protoOf(InternalHashMap).l = function () {
  return this.p5_1;
};
protoOf(InternalHashMap).s1 = function (value) {
  return findValue(this, value) >= 0;
};
protoOf(InternalHashMap).t1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.i5_1)[index];
};
protoOf(InternalHashMap).k4 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).v3 = function (key, value) {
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
protoOf(InternalHashMap).l4 = function (from) {
  this.o4();
  putAllEntries(this, from.w1());
};
protoOf(InternalHashMap).j4 = function () {
  this.o4();
  var inductionVariable = 0;
  var last = this.m5_1 - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var hash = this.j5_1[i];
      if (hash >= 0) {
        this.k5_1[hash] = 0;
        this.j5_1[i] = -1;
      }
    }
     while (!(i === last));
  resetRange(this.h5_1, 0, this.m5_1);
  var tmp0_safe_receiver = this.i5_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetRange(tmp0_safe_receiver, 0, this.m5_1);
  }
  this.p5_1 = 0;
  this.m5_1 = 0;
  registerModification(this);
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
  var it = this.w4();
  while (it.j()) {
    result = result + it.r6() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.p5_1, 3) | 0);
  sb.v6('{');
  var i = 0;
  var it = this.w4();
  while (it.j()) {
    if (i > 0) {
      sb.v6(', ');
    }
    it.s6(sb);
    i = i + 1 | 0;
  }
  sb.v6('}');
  return sb.toString();
};
protoOf(InternalHashMap).o4 = function () {
  if (this.q5_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).z4 = function (entry) {
  var index = findKey(this, entry.p1());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.i5_1)[index], entry.q1());
};
protoOf(InternalHashMap).x6 = function (entry) {
  return this.z4(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).n4 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).t4 = function () {
  return new ValuesItr(this);
};
protoOf(InternalHashMap).w4 = function () {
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
protoOf(LinkedHashMap).r2 = function () {
  return this.h4_1.o4();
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
protoOf(LinkedHashSet).r2 = function () {
  return this.g5_1.o4();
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
function roundToInt(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4)) {
    throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
  } else if (_this__u8e3s4 > 2147483647) {
    tmp = 2147483647;
  } else if (_this__u8e3s4 < -2147483648) {
    tmp = -2147483648;
  } else {
    tmp = numberToInt(Math.round(_this__u8e3s4));
  }
  return tmp;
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
  this.t6_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.t6_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.t6_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).c = function (startIndex, endIndex) {
  return substring(this.t6_1, startIndex, endIndex);
};
protoOf(StringBuilder).w6 = function (value) {
  this.t6_1 = this.t6_1 + toString(value);
  return this;
};
protoOf(StringBuilder).h = function (value) {
  this.t6_1 = this.t6_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).f7 = function (value, startIndex, endIndex) {
  return this.g7(value == null ? 'null' : value, startIndex, endIndex);
};
protoOf(StringBuilder).u6 = function (value) {
  this.t6_1 = this.t6_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).v6 = function (value) {
  var tmp = this;
  var tmp_0 = this.t6_1;
  tmp.t6_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.t6_1;
};
protoOf(StringBuilder).g7 = function (value, startIndex, endIndex) {
  var stringCsq = toString_1(value);
  Companion_instance_5.h7(startIndex, endIndex, stringCsq.length);
  this.t6_1 = this.t6_1 + substring(stringCsq, startIndex, endIndex);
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
function isUpperCase(_this__u8e3s4) {
  if (_Char___init__impl__6a9atx(65) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(90) : false) {
    return true;
  }
  if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
    return false;
  }
  return isUpperCaseImpl(_this__u8e3s4);
}
function isLowerCase(_this__u8e3s4) {
  if (_Char___init__impl__6a9atx(97) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(122) : false) {
    return true;
  }
  if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
    return false;
  }
  return isLowerCaseImpl(_this__u8e3s4);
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
function toDouble(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.also' call
  var this_0 = +_this__u8e3s4;
  if (isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4))) {
    numberFormatError(_this__u8e3s4);
  }
  return this_0;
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
function Regex_init_$Init$(pattern, option, $this) {
  Regex.call($this, pattern, setOf(option));
  return $this;
}
function Regex_init_$Create$(pattern, option) {
  return Regex_init_$Init$(pattern, option, objectCreate(protoOf(Regex)));
}
function Regex_init_$Init$_0(pattern, $this) {
  Regex.call($this, pattern, emptySet());
  return $this;
}
function Regex_init_$Create$_0(pattern) {
  return Regex_init_$Init$_0(pattern, objectCreate(protoOf(Regex)));
}
function initMatchesEntirePattern($this) {
  var tmp0_elvis_lhs = $this.m7_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.run' call
    var tmp_0;
    if (startsWith_0($this.i7_1, _Char___init__impl__6a9atx(94)) && endsWith_0($this.i7_1, _Char___init__impl__6a9atx(36))) {
      tmp_0 = $this.k7_1;
    } else {
      return new RegExp('^' + trimEnd(trimStart($this.i7_1, charArrayOf([_Char___init__impl__6a9atx(94)])), charArrayOf([_Char___init__impl__6a9atx(36)])) + '$', toFlags($this.j7_1, 'gu'));
    }
    // Inline function 'kotlin.also' call
    var this_0 = tmp_0;
    $this.m7_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function Companion_4() {
  Companion_instance_4 = this;
  this.n7_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
  this.o7_1 = new RegExp('[\\\\$]', 'g');
  this.p7_1 = new RegExp('\\$', 'g');
}
protoOf(Companion_4).q7 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.n7_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '\\$&');
};
protoOf(Companion_4).r7 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.p7_1;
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
    return this$0.s7($input, $startIndex);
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
  this.i7_1 = pattern;
  this.j7_1 = toSet_0(options);
  this.k7_1 = new RegExp(pattern, toFlags(options, 'gu'));
  this.l7_1 = null;
  this.m7_1 = null;
}
protoOf(Regex).t7 = function (input) {
  reset(this.k7_1);
  var match = this.k7_1.exec(toString_1(input));
  return !(match == null) && match.index === 0 && this.k7_1.lastIndex === charSequenceLength(input);
};
protoOf(Regex).u7 = function (input) {
  reset(this.k7_1);
  return this.k7_1.test(toString_1(input));
};
protoOf(Regex).s7 = function (input, startIndex) {
  if (startIndex < 0 || startIndex > charSequenceLength(input)) {
    throw IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
  }
  return findNext(this.k7_1, toString_1(input), startIndex, this.k7_1);
};
protoOf(Regex).v7 = function (input, startIndex, $super) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  return $super === VOID ? this.s7(input, startIndex) : $super.s7.call(this, input, startIndex);
};
protoOf(Regex).w7 = function (input, startIndex) {
  if (startIndex < 0 || startIndex > charSequenceLength(input)) {
    throw IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
  }
  var tmp = Regex$findAll$lambda(this, input, startIndex);
  return generateSequence(tmp, Regex$findAll$lambda_0);
};
protoOf(Regex).x7 = function (input, startIndex, $super) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  return $super === VOID ? this.w7(input, startIndex) : $super.w7.call(this, input, startIndex);
};
protoOf(Regex).y7 = function (input) {
  return findNext(initMatchesEntirePattern(this), toString_1(input), 0, this.k7_1);
};
protoOf(Regex).z7 = function (input, replacement) {
  if (!contains_2(replacement, _Char___init__impl__6a9atx(92)) && !contains_2(replacement, _Char___init__impl__6a9atx(36))) {
    var tmp0 = toString_1(input);
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.k7_1;
    // Inline function 'kotlin.js.asDynamic' call
    return tmp0.replace(pattern, replacement);
  }
  return this.a8(input, Regex$replace$lambda(replacement));
};
protoOf(Regex).a8 = function (input, transform) {
  var match = this.v7(input);
  if (match == null)
    return toString_1(input);
  var lastStart = 0;
  var length = charSequenceLength(input);
  var sb = StringBuilder_init_$Create$(length);
  do {
    var foundMatch = ensureNotNull(match);
    sb.f7(input, lastStart, foundMatch.b8().f8());
    sb.h(transform(foundMatch));
    lastStart = foundMatch.b8().g8() + 1 | 0;
    match = foundMatch.k();
  }
   while (lastStart < length && !(match == null));
  if (lastStart < length) {
    sb.f7(input, lastStart, length);
  }
  return sb.toString();
};
protoOf(Regex).h8 = function (input, limit) {
  requireNonNegativeLimit(limit);
  // Inline function 'kotlin.let' call
  var it = this.x7(input);
  var matches = limit === 0 ? it : take_0(it, limit - 1 | 0);
  // Inline function 'kotlin.collections.mutableListOf' call
  var result = ArrayList_init_$Create$();
  var lastStart = 0;
  var _iterator__ex2g4s = matches.i();
  while (_iterator__ex2g4s.j()) {
    var match = _iterator__ex2g4s.k();
    result.g(toString_1(charSequenceSubSequence(input, lastStart, match.b8().f8())));
    lastStart = match.b8().g8() + 1 | 0;
  }
  result.g(toString_1(charSequenceSubSequence(input, lastStart, charSequenceLength(input))));
  return result;
};
protoOf(Regex).toString = function () {
  return this.k7_1.toString();
};
var RegexOption_IGNORE_CASE_instance;
var RegexOption_MULTILINE_instance;
var RegexOption_entriesInitialized;
function RegexOption_initEntries() {
  if (RegexOption_entriesInitialized)
    return Unit_instance;
  RegexOption_entriesInitialized = true;
  RegexOption_IGNORE_CASE_instance = new RegexOption('IGNORE_CASE', 0, 'i');
  RegexOption_MULTILINE_instance = new RegexOption('MULTILINE', 1, 'm');
}
function RegexOption(name, ordinal, value) {
  Enum.call(this, name, ordinal);
  this.k8_1 = value;
}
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
      result.w6(charCodeAt(replacement, _unary__edvuaz_0));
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
        var tmp0_safe_receiver = get(match.l8(), groupName);
        var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m8_1;
        result.v6(tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
        index = endIndex + 1 | 0;
      } else {
        var containsArg = charCodeAt(replacement, index);
        if (!(_Char___init__impl__6a9atx(48) <= containsArg ? containsArg <= _Char___init__impl__6a9atx(57) : false))
          throw IllegalArgumentException_init_$Create$_0('Invalid capturing group reference');
        var groups = match.l8();
        var endIndex_0 = readGroupIndex(replacement, index, groups.l());
        var groupIndex = toInt(substring(replacement, index, endIndex_0));
        if (groupIndex >= groups.l())
          throw IndexOutOfBoundsException_init_$Create$_0('Group with index ' + groupIndex + ' does not exist');
        var tmp2_safe_receiver = groups.m(groupIndex);
        var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.m8_1;
        result.v6(tmp3_elvis_lhs == null ? '' : tmp3_elvis_lhs);
        index = endIndex_0;
      }
    } else {
      result.w6(char);
    }
  }
  return result.toString();
}
function MatchGroup(value) {
  this.m8_1 = value;
}
protoOf(MatchGroup).toString = function () {
  return 'MatchGroup(value=' + this.m8_1 + ')';
};
protoOf(MatchGroup).hashCode = function () {
  return getStringHashCode(this.m8_1);
};
protoOf(MatchGroup).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof MatchGroup))
    return false;
  if (!(this.m8_1 === other.m8_1))
    return false;
  return true;
};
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
  return namedGroups.n8(name);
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
  return it.k8_1;
}
function findNext$o$groups$o$iterator$lambda(this$0) {
  return function (it) {
    return this$0.m(it);
  };
}
function hasOwnPrototypeProperty($this, o, name) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Object.prototype.hasOwnProperty.call(o, name);
}
function advanceToNextCharacter($this, index) {
  if (index < get_lastIndex_1($this.w8_1)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var code1 = $this.w8_1.charCodeAt(index);
    if (55296 <= code1 ? code1 <= 56319 : false) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var code2 = $this.w8_1.charCodeAt(index + 1 | 0);
      if (56320 <= code2 ? code2 <= 57343 : false) {
        return index + 2 | 0;
      }
    }
  }
  return index + 1 | 0;
}
function findNext$1$groups$1($match, this$0) {
  this.o8_1 = $match;
  this.p8_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(findNext$1$groups$1).l = function () {
  return this.o8_1.length;
};
protoOf(findNext$1$groups$1).i = function () {
  var tmp = asSequence(get_indices(this));
  return map(tmp, findNext$o$groups$o$iterator$lambda(this)).i();
};
protoOf(findNext$1$groups$1).m = function (index) {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_safe_receiver = this.o8_1[index];
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = new MatchGroup(tmp0_safe_receiver);
  }
  return tmp;
};
protoOf(findNext$1$groups$1).n8 = function (name) {
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_elvis_lhs = this.o8_1.groups;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalArgumentException_init_$Create$_0('Capturing group with name {' + name + '} does not exist. No named capturing group was defined in Regex');
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var groups = tmp;
  if (!hasOwnPrototypeProperty(this.p8_1, groups, name))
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
function findNext$1$groupValues$1($match) {
  this.x8_1 = $match;
  AbstractList.call(this);
}
protoOf(findNext$1$groupValues$1).l = function () {
  return this.x8_1.length;
};
protoOf(findNext$1$groupValues$1).m = function (index) {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_elvis_lhs = this.x8_1[index];
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
function findNext$1($range, $match, $nextPattern, $input) {
  this.t8_1 = $range;
  this.u8_1 = $match;
  this.v8_1 = $nextPattern;
  this.w8_1 = $input;
  this.q8_1 = $range;
  var tmp = this;
  tmp.r8_1 = new findNext$1$groups$1($match, this);
  this.s8_1 = null;
}
protoOf(findNext$1).b8 = function () {
  return this.q8_1;
};
protoOf(findNext$1).q1 = function () {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = this.u8_1[0];
  return ensureNotNull(tmp$ret$1);
};
protoOf(findNext$1).l8 = function () {
  return this.r8_1;
};
protoOf(findNext$1).y8 = function () {
  if (this.s8_1 == null) {
    var tmp = this;
    tmp.s8_1 = new findNext$1$groupValues$1(this.u8_1);
  }
  return ensureNotNull(this.s8_1);
};
protoOf(findNext$1).k = function () {
  return findNext(this.v8_1, this.w8_1, this.t8_1.s() ? advanceToNextCharacter(this, this.t8_1.f8()) : this.t8_1.g8() + 1 | 0, this.v8_1);
};
function RegexOption_IGNORE_CASE_getInstance() {
  RegexOption_initEntries();
  return RegexOption_IGNORE_CASE_instance;
}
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
  this.z8_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).a9 = function (a, b) {
  return this.z8_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0).h2 = function () {
  return this.z8_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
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
  return hashCode_0(this.h2());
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
  var tmp2 = new RegExp(Companion_getInstance_4().q7(oldValue), ignoreCase ? 'gui' : 'gu');
  // Inline function 'kotlin.text.nativeReplace' call
  var replacement = Companion_getInstance_4().r7(newValue);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.replace(tmp2, replacement);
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
function equals_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (_this__u8e3s4 == null)
    return other == null;
  if (other == null)
    return false;
  if (!ignoreCase)
    return _this__u8e3s4 == other;
  if (!(_this__u8e3s4.length === other.length))
    return false;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  if (inductionVariable < last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var thisChar = charCodeAt(_this__u8e3s4, index);
      var otherChar = charCodeAt(other, index);
      if (!equals_1(thisChar, otherChar, ignoreCase)) {
        return false;
      }
    }
     while (inductionVariable < last);
  return true;
}
function replace_0(_this__u8e3s4, oldChar, newChar, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp2 = new RegExp(Companion_getInstance_4().q7(toString(oldChar)), ignoreCase ? 'gui' : 'gu');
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
protoOf(AbstractCollection).n = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.s();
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
      tmp = elements.s();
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
      if (!this.n(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).s = function () {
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
  this.b9_1 = list;
  this.c9_1 = fromIndex;
  this.d9_1 = 0;
  Companion_instance_5.k3(this.c9_1, toIndex, this.b9_1.l());
  this.d9_1 = toIndex - this.c9_1 | 0;
}
protoOf(SubList_0).m = function (index) {
  Companion_instance_5.m3(index, this.d9_1);
  return this.b9_1.m(this.c9_1 + index | 0);
};
protoOf(SubList_0).l = function () {
  return this.d9_1;
};
protoOf(SubList_0).n1 = function (fromIndex, toIndex) {
  Companion_instance_5.k3(fromIndex, toIndex, this.d9_1);
  return new SubList_0(this.b9_1, this.c9_1 + fromIndex | 0, this.c9_1 + toIndex | 0);
};
function IteratorImpl_0($outer) {
  this.f9_1 = $outer;
  this.e9_1 = 0;
}
protoOf(IteratorImpl_0).j = function () {
  return this.e9_1 < this.f9_1.l();
};
protoOf(IteratorImpl_0).k = function () {
  if (!this.j())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.e9_1;
  this.e9_1 = _unary__edvuaz + 1 | 0;
  return this.f9_1.m(_unary__edvuaz);
};
function ListIteratorImpl_0($outer, index) {
  this.i9_1 = $outer;
  IteratorImpl_0.call(this, $outer);
  Companion_instance_5.d3(index, this.i9_1.l());
  this.e9_1 = index;
}
protoOf(ListIteratorImpl_0).e3 = function () {
  return this.e9_1 > 0;
};
protoOf(ListIteratorImpl_0).f3 = function () {
  if (!this.e3())
    throw NoSuchElementException_init_$Create$();
  this.e9_1 = this.e9_1 - 1 | 0;
  return this.i9_1.m(this.e9_1);
};
function Companion_5() {
  this.c3_1 = 2147483639;
}
protoOf(Companion_5).m3 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).d3 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).k3 = function (fromIndex, toIndex, size) {
  if (fromIndex < 0 || toIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
  }
  if (fromIndex > toIndex) {
    throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
  }
};
protoOf(Companion_5).h7 = function (startIndex, endIndex, size) {
  if (startIndex < 0 || endIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
  }
  if (startIndex > endIndex) {
    throw IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
  }
};
protoOf(Companion_5).u5 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_5).o3 = function (c) {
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
protoOf(Companion_5).n3 = function (c, other) {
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
  return Companion_instance_5.n3(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_5.o3(this);
};
function AbstractMap$keys$1$iterator$1($entryIterator) {
  this.j9_1 = $entryIterator;
}
protoOf(AbstractMap$keys$1$iterator$1).j = function () {
  return this.j9_1.j();
};
protoOf(AbstractMap$keys$1$iterator$1).k = function () {
  return this.j9_1.k().p1();
};
function AbstractMap$values$1$iterator$1($entryIterator) {
  this.k9_1 = $entryIterator;
}
protoOf(AbstractMap$values$1$iterator$1).j = function () {
  return this.k9_1.j();
};
protoOf(AbstractMap$values$1$iterator$1).k = function () {
  return this.k9_1.k().q1();
};
function toString_2($this, entry) {
  return toString_3($this, entry.p1()) + '=' + toString_3($this, entry.q1());
}
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.w1();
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
function AbstractMap$keys$1(this$0) {
  this.l9_1 = this$0;
  AbstractSet.call(this);
}
protoOf(AbstractMap$keys$1).k4 = function (element) {
  return this.l9_1.r1(element);
};
protoOf(AbstractMap$keys$1).n = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.k4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(AbstractMap$keys$1).i = function () {
  var entryIterator = this.l9_1.w1().i();
  return new AbstractMap$keys$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$keys$1).l = function () {
  return this.l9_1.l();
};
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_2(this$0, it);
  };
}
function AbstractMap$values$1(this$0) {
  this.m9_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(AbstractMap$values$1).q4 = function (element) {
  return this.m9_1.s1(element);
};
protoOf(AbstractMap$values$1).n = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.q4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(AbstractMap$values$1).i = function () {
  var entryIterator = this.m9_1.w1().i();
  return new AbstractMap$values$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$values$1).l = function () {
  return this.m9_1.l();
};
function AbstractMap() {
  this.w3_1 = null;
  this.x3_1 = null;
}
protoOf(AbstractMap).r1 = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).s1 = function (value) {
  var tmp0 = this.w1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.s();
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
protoOf(AbstractMap).y3 = function (entry) {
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
  var tmp0 = other.w1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.s();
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
      if (!this.y3(element)) {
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
  return hashCode_0(this.w1());
};
protoOf(AbstractMap).s = function () {
  return this.l() === 0;
};
protoOf(AbstractMap).l = function () {
  return this.w1().l();
};
protoOf(AbstractMap).u1 = function () {
  if (this.w3_1 == null) {
    var tmp = this;
    tmp.w3_1 = new AbstractMap$keys$1(this);
  }
  return ensureNotNull(this.w3_1);
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.w1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
protoOf(AbstractMap).v1 = function () {
  if (this.x3_1 == null) {
    var tmp = this;
    tmp.x3_1 = new AbstractMap$values$1(this);
  }
  return ensureNotNull(this.x3_1);
};
function Companion_7() {
}
protoOf(Companion_7).a4 = function (c) {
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
protoOf(Companion_7).z3 = function (c, other) {
  if (!(c.l() === other.l()))
    return false;
  return c.o1(other);
};
var Companion_instance_7;
function Companion_getInstance_7() {
  return Companion_instance_7;
}
function AbstractSet() {
  AbstractCollection.call(this);
}
protoOf(AbstractSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_7.z3(this, other);
};
protoOf(AbstractSet).hashCode = function () {
  return Companion_instance_7.a4(this);
};
function collectionToArrayCommonImpl(collection) {
  if (collection.s()) {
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
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function get_indices(_this__u8e3s4) {
  return numberRangeToNumber(0, _this__u8e3s4.l() - 1 | 0);
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.l() - 1 | 0;
}
function emptyList() {
  return EmptyList_getInstance();
}
function mutableListOf(elements) {
  var tmp;
  if (elements.length === 0) {
    tmp = ArrayList_init_$Create$();
  } else {
    // Inline function 'kotlin.collections.asArrayList' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = new ArrayList(elements);
  }
  return tmp;
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.l()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.m(0));
    default:
      return _this__u8e3s4;
  }
}
function EmptyList() {
  EmptyList_instance = this;
  this.n9_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.s();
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
protoOf(EmptyList).s = function () {
  return true;
};
protoOf(EmptyList).o9 = function (element) {
  return false;
};
protoOf(EmptyList).n = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.o9(tmp);
};
protoOf(EmptyList).m = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).p9 = function (element) {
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
  return this.p9(tmp);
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
function EmptyIterator() {
}
protoOf(EmptyIterator).j = function () {
  return false;
};
protoOf(EmptyIterator).e3 = function () {
  return false;
};
protoOf(EmptyIterator).k = function () {
  throw NoSuchElementException_init_$Create$();
};
protoOf(EmptyIterator).f3 = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function throwCountOverflow() {
  throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
}
function asCollection(_this__u8e3s4, isVarargs) {
  isVarargs = isVarargs === VOID ? false : isVarargs;
  return new ArrayAsCollection(_this__u8e3s4, isVarargs);
}
function ArrayAsCollection(values, isVarargs) {
  this.q9_1 = values;
  this.r9_1 = isVarargs;
}
protoOf(ArrayAsCollection).l = function () {
  return this.q9_1.length;
};
protoOf(ArrayAsCollection).s = function () {
  // Inline function 'kotlin.collections.isEmpty' call
  return this.q9_1.length === 0;
};
protoOf(ArrayAsCollection).s9 = function (element) {
  return contains(this.q9_1, element);
};
protoOf(ArrayAsCollection).n = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.s9((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(ArrayAsCollection).i = function () {
  return arrayIterator(this.q9_1);
};
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.l();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function collectionSizeOrNull(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.l();
  } else {
    tmp = null;
  }
  return tmp;
}
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.t9(key);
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
function getValue(_this__u8e3s4, key) {
  return getOrImplicitDefault(_this__u8e3s4, key);
}
function mapOf(pairs) {
  return pairs.length > 0 ? toMap(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
}
function emptyMap() {
  var tmp = EmptyMap_getInstance();
  return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
}
function toMap(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll(destination, _this__u8e3s4);
  return destination;
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.u9_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.s();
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
protoOf(EmptyMap).s = function () {
  return true;
};
protoOf(EmptyMap).v9 = function (key) {
  return false;
};
protoOf(EmptyMap).r1 = function (key) {
  if (!(key == null ? true : !(key == null)))
    return false;
  return this.v9((key == null ? true : !(key == null)) ? key : THROW_CCE());
};
protoOf(EmptyMap).w9 = function (key) {
  return null;
};
protoOf(EmptyMap).t1 = function (key) {
  if (!(key == null ? true : !(key == null)))
    return null;
  return this.w9((key == null ? true : !(key == null)) ? key : THROW_CCE());
};
protoOf(EmptyMap).w1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).u1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).v1 = function () {
  return EmptyList_getInstance();
};
var EmptyMap_instance;
function EmptyMap_getInstance() {
  if (EmptyMap_instance == null)
    new EmptyMap();
  return EmptyMap_instance;
}
function putAll(_this__u8e3s4, pairs) {
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var key = _destruct__k2r9zo.z9();
    var value = _destruct__k2r9zo.aa();
    _this__u8e3s4.v3(key, value);
  }
}
function removeLastOrNull(_this__u8e3s4) {
  return _this__u8e3s4.s() ? null : _this__u8e3s4.x2(get_lastIndex_0(_this__u8e3s4));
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
    tmp = toList_0(_this__u8e3s4);
  }
  return tmp;
}
function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
  var result = false;
  // Inline function 'kotlin.with' call
  var $this$with = _this__u8e3s4.i();
  while ($this$with.j())
    if (predicate($this$with.k()) === predicateResultToRemove) {
      $this$with.v2();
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
  return this.ba();
};
function asReversed(_this__u8e3s4) {
  return new ReversedListReadOnly(_this__u8e3s4);
}
function ReversedListReadOnly$listIterator$1(this$0, $index) {
  this.da_1 = this$0;
  this.ca_1 = this$0.ea_1.t(reversePositionIndex(this$0, $index));
}
protoOf(ReversedListReadOnly$listIterator$1).j = function () {
  return this.ca_1.e3();
};
protoOf(ReversedListReadOnly$listIterator$1).e3 = function () {
  return this.ca_1.j();
};
protoOf(ReversedListReadOnly$listIterator$1).k = function () {
  return this.ca_1.f3();
};
protoOf(ReversedListReadOnly$listIterator$1).f3 = function () {
  return this.ca_1.k();
};
function ReversedListReadOnly(delegate) {
  AbstractList.call(this);
  this.ea_1 = delegate;
}
protoOf(ReversedListReadOnly).l = function () {
  return this.ea_1.l();
};
protoOf(ReversedListReadOnly).m = function (index) {
  return this.ea_1.m(reverseElementIndex(this, index));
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
function generateSequence(seedFunction, nextFunction) {
  return new GeneratorSequence(seedFunction, nextFunction);
}
function TransformingSequence$iterator$1(this$0) {
  this.ga_1 = this$0;
  this.fa_1 = this$0.ha_1.i();
}
protoOf(TransformingSequence$iterator$1).k = function () {
  return this.ga_1.ia_1(this.fa_1.k());
};
protoOf(TransformingSequence$iterator$1).j = function () {
  return this.fa_1.j();
};
function TransformingSequence(sequence, transformer) {
  this.ha_1 = sequence;
  this.ia_1 = transformer;
}
protoOf(TransformingSequence).i = function () {
  return new TransformingSequence$iterator$1(this);
};
function calcNext($this) {
  while ($this.ja_1.j()) {
    var item = $this.ja_1.k();
    if ($this.ma_1.pa_1(item) === $this.ma_1.oa_1) {
      $this.la_1 = item;
      $this.ka_1 = 1;
      return Unit_instance;
    }
  }
  $this.ka_1 = 0;
}
function FilteringSequence$iterator$1(this$0) {
  this.ma_1 = this$0;
  this.ja_1 = this$0.na_1.i();
  this.ka_1 = -1;
  this.la_1 = null;
}
protoOf(FilteringSequence$iterator$1).k = function () {
  if (this.ka_1 === -1) {
    calcNext(this);
  }
  if (this.ka_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var result = this.la_1;
  this.la_1 = null;
  this.ka_1 = -1;
  return (result == null ? true : !(result == null)) ? result : THROW_CCE();
};
protoOf(FilteringSequence$iterator$1).j = function () {
  if (this.ka_1 === -1) {
    calcNext(this);
  }
  return this.ka_1 === 1;
};
function FilteringSequence(sequence, sendWhen, predicate) {
  sendWhen = sendWhen === VOID ? true : sendWhen;
  this.na_1 = sequence;
  this.oa_1 = sendWhen;
  this.pa_1 = predicate;
}
protoOf(FilteringSequence).i = function () {
  return new FilteringSequence$iterator$1(this);
};
function emptySequence() {
  return EmptySequence_instance;
}
function DropTakeSequence() {
}
function TakeSequence$iterator$1(this$0) {
  this.qa_1 = this$0.ta_1;
  this.ra_1 = this$0.sa_1.i();
}
protoOf(TakeSequence$iterator$1).k = function () {
  if (this.qa_1 === 0)
    throw NoSuchElementException_init_$Create$();
  this.qa_1 = this.qa_1 - 1 | 0;
  return this.ra_1.k();
};
protoOf(TakeSequence$iterator$1).j = function () {
  return this.qa_1 > 0 && this.ra_1.j();
};
function TakeSequence(sequence, count) {
  this.sa_1 = sequence;
  this.ta_1 = count;
  // Inline function 'kotlin.require' call
  if (!(this.ta_1 >= 0)) {
    var message = 'count must be non-negative, but was ' + this.ta_1 + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(TakeSequence).y = function (n) {
  return n >= this.ta_1 ? this : new TakeSequence(this.sa_1, n);
};
protoOf(TakeSequence).i = function () {
  return new TakeSequence$iterator$1(this);
};
function calcNext_0($this) {
  $this.ua_1 = $this.va_1 === -2 ? $this.wa_1.xa_1() : $this.wa_1.ya_1(ensureNotNull($this.ua_1));
  $this.va_1 = $this.ua_1 == null ? 0 : 1;
}
function GeneratorSequence$iterator$1(this$0) {
  this.wa_1 = this$0;
  this.ua_1 = null;
  this.va_1 = -2;
}
protoOf(GeneratorSequence$iterator$1).k = function () {
  if (this.va_1 < 0) {
    calcNext_0(this);
  }
  if (this.va_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.ua_1;
  var result = !(tmp == null) ? tmp : THROW_CCE();
  this.va_1 = -1;
  return result;
};
protoOf(GeneratorSequence$iterator$1).j = function () {
  if (this.va_1 < 0) {
    calcNext_0(this);
  }
  return this.va_1 === 1;
};
function GeneratorSequence(getInitialValue, getNextValue) {
  this.xa_1 = getInitialValue;
  this.ya_1 = getNextValue;
}
protoOf(GeneratorSequence).i = function () {
  return new GeneratorSequence$iterator$1(this);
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
function EmptySet() {
  EmptySet_instance = this;
  this.za_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.s();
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
protoOf(EmptySet).s = function () {
  return true;
};
protoOf(EmptySet).o9 = function (element) {
  return false;
};
protoOf(EmptySet).n = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.o9(tmp);
};
protoOf(EmptySet).ab = function (elements) {
  return elements.s();
};
protoOf(EmptySet).o1 = function (elements) {
  return this.ab(elements);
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
function hashSetOf(elements) {
  return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
}
function compareBy(selectors) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(selectors.length > 0)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp = compareBy$lambda(selectors);
  return new sam$kotlin_Comparator$0_0(tmp);
}
function naturalOrder() {
  var tmp = NaturalOrderComparator_instance;
  return isInterface(tmp, Comparator) ? tmp : THROW_CCE();
}
function compareValuesByImpl(a, b, selectors) {
  var inductionVariable = 0;
  var last = selectors.length;
  while (inductionVariable < last) {
    var fn = selectors[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var v1 = fn(a);
    var v2 = fn(b);
    var diff = compareValues(v1, v2);
    if (!(diff === 0))
      return diff;
  }
  return 0;
}
function NaturalOrderComparator() {
}
protoOf(NaturalOrderComparator).bb = function (a, b) {
  return compareTo(a, b);
};
protoOf(NaturalOrderComparator).compare = function (a, b) {
  var tmp = (!(a == null) ? isComparable(a) : false) ? a : THROW_CCE();
  return this.bb(tmp, (!(b == null) ? isComparable(b) : false) ? b : THROW_CCE());
};
var NaturalOrderComparator_instance;
function NaturalOrderComparator_getInstance() {
  return NaturalOrderComparator_instance;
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
function sam$kotlin_Comparator$0_0(function_0) {
  this.cb_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).a9 = function (a, b) {
  return this.cb_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).h2 = function () {
  return this.cb_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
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
  return hashCode_0(this.h2());
};
function compareBy$lambda($selectors) {
  return function (a, b) {
    return compareValuesByImpl(a, b, $selectors);
  };
}
function enumEntries(entries) {
  return new EnumEntriesList(entries);
}
function EnumEntriesList(entries) {
  AbstractList.call(this);
  this.db_1 = entries;
}
protoOf(EnumEntriesList).l = function () {
  return this.db_1.length;
};
protoOf(EnumEntriesList).m = function (index) {
  Companion_instance_5.m3(index, this.db_1.length);
  return this.db_1[index];
};
protoOf(EnumEntriesList).eb = function (element) {
  if (element === null)
    return false;
  var target = getOrNull(this.db_1, element.y1_1);
  return target === element;
};
protoOf(EnumEntriesList).n = function (element) {
  if (!(element instanceof Enum))
    return false;
  return this.eb(element instanceof Enum ? element : THROW_CCE());
};
protoOf(EnumEntriesList).fb = function (element) {
  if (element === null)
    return -1;
  var ordinal = element.y1_1;
  var target = getOrNull(this.db_1, ordinal);
  return target === element ? ordinal : -1;
};
protoOf(EnumEntriesList).u = function (element) {
  if (!(element instanceof Enum))
    return -1;
  return this.fb(element instanceof Enum ? element : THROW_CCE());
};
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
protoOf(IntRange).f8 = function () {
  return this.gb_1;
};
protoOf(IntRange).g8 = function () {
  return this.hb_1;
};
protoOf(IntRange).s = function () {
  return this.gb_1 > this.hb_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.s() && other.s() || (this.gb_1 === other.gb_1 && this.hb_1 === other.hb_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.s() ? -1 : imul_0(31, this.gb_1) + this.hb_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.gb_1 + '..' + this.hb_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.jb_1 = step;
  this.kb_1 = last;
  this.lb_1 = this.jb_1 > 0 ? first <= last : first >= last;
  this.mb_1 = this.lb_1 ? first : this.kb_1;
}
protoOf(IntProgressionIterator).j = function () {
  return this.lb_1;
};
protoOf(IntProgressionIterator).ba = function () {
  var value = this.mb_1;
  if (value === this.kb_1) {
    if (!this.lb_1)
      throw NoSuchElementException_init_$Create$();
    this.lb_1 = false;
  } else {
    this.mb_1 = this.mb_1 + this.jb_1 | 0;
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
  this.gb_1 = start;
  this.hb_1 = getProgressionLastElement(start, endInclusive, step);
  this.ib_1 = step;
}
protoOf(IntProgression).i = function () {
  return new IntProgressionIterator(this.gb_1, this.hb_1, this.ib_1);
};
protoOf(IntProgression).s = function () {
  return this.ib_1 > 0 ? this.gb_1 > this.hb_1 : this.gb_1 < this.hb_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.s() && other.s() || (this.gb_1 === other.gb_1 && this.hb_1 === other.hb_1 && this.ib_1 === other.ib_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.s() ? -1 : imul_0(31, imul_0(31, this.gb_1) + this.hb_1 | 0) + this.ib_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.ib_1 > 0 ? '' + this.gb_1 + '..' + this.hb_1 + ' step ' + this.ib_1 : '' + this.gb_1 + ' downTo ' + this.hb_1 + ' step ' + (-this.ib_1 | 0);
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.h(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.h(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.w6(element.b1_1);
      else {
        _this__u8e3s4.h(toString_1(element));
      }
    }
  }
}
function equals_1(_this__u8e3s4, other, ignoreCase) {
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
function padStart(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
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
    var tmp$ret$0 = substring_2(_this__u8e3s4, item);
    destination.g(tmp$ret$0);
  }
  return destination;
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
function substring_1(_this__u8e3s4, range) {
  return substring(_this__u8e3s4, range.f8(), range.g8() + 1 | 0);
}
function trim(_this__u8e3s4, chars) {
  // Inline function 'kotlin.text.trim' call
  // Inline function 'kotlin.text.trim' call
  var this_0 = isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE();
  var startIndex = 0;
  var endIndex = charSequenceLength(this_0) - 1 | 0;
  var startFound = false;
  $l$loop: while (startIndex <= endIndex) {
    var index = !startFound ? startIndex : endIndex;
    var it = charSequenceGet(this_0, index);
    var match = contains_0(chars, it);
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
  var tmp$ret$1 = charSequenceSubSequence(this_0, startIndex, endIndex + 1 | 0);
  return toString_1(tmp$ret$1);
}
function contains_2(_this__u8e3s4, char, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return indexOf_2(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
}
function removeSuffix(_this__u8e3s4, suffix) {
  if (endsWith_1(_this__u8e3s4, suffix)) {
    return substring(_this__u8e3s4, 0, _this__u8e3s4.length - charSequenceLength(suffix) | 0);
  }
  return _this__u8e3s4;
}
function lines(_this__u8e3s4) {
  return toList_1(lineSequence(_this__u8e3s4));
}
function removePrefix(_this__u8e3s4, prefix) {
  if (startsWith_1(_this__u8e3s4, prefix)) {
    return substring_0(_this__u8e3s4, charSequenceLength(prefix));
  }
  return _this__u8e3s4;
}
function contains_3(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (typeof other === 'string') {
    tmp = indexOf_3(_this__u8e3s4, other, VOID, ignoreCase) >= 0;
  } else {
    tmp = indexOf_4(_this__u8e3s4, other, 0, charSequenceLength(_this__u8e3s4), ignoreCase) >= 0;
  }
  return tmp;
}
function trimStart(_this__u8e3s4, chars) {
  // Inline function 'kotlin.text.trimStart' call
  var tmp0 = isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE();
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.text.trimStart' call
    var inductionVariable = 0;
    var last = charSequenceLength(tmp0) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = charSequenceGet(tmp0, index);
        if (!contains_0(chars, it)) {
          tmp$ret$1 = charSequenceSubSequence(tmp0, index, charSequenceLength(tmp0));
          break $l$block;
        }
      }
       while (inductionVariable <= last);
    tmp$ret$1 = '';
  }
  return toString_1(tmp$ret$1);
}
function substringAfter(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_2(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, index + 1 | 0, _this__u8e3s4.length);
}
function substringBefore(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_2(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, 0, index);
}
function substringAfterLast(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = lastIndexOf(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, index + 1 | 0, _this__u8e3s4.length);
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
function trimEnd(_this__u8e3s4, chars) {
  // Inline function 'kotlin.text.trimEnd' call
  var tmp0 = isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE();
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.text.trimEnd' call
    var inductionVariable = charSequenceLength(tmp0) - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var it = charSequenceGet(tmp0, index);
        if (!contains_0(chars, it)) {
          tmp$ret$1 = charSequenceSubSequence(tmp0, 0, index + 1 | 0);
          break $l$block;
        }
      }
       while (0 <= inductionVariable);
    tmp$ret$1 = '';
  }
  return toString_1(tmp$ret$1);
}
function indexOf_3(_this__u8e3s4, string, startIndex, ignoreCase) {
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
    tmp = indexOf_4(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(string, startIndex);
  }
  return tmp;
}
function startsWith_0(_this__u8e3s4, char, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return charSequenceLength(_this__u8e3s4) > 0 && equals_1(charSequenceGet(_this__u8e3s4, 0), char, ignoreCase);
}
function endsWith_0(_this__u8e3s4, char, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return charSequenceLength(_this__u8e3s4) > 0 && equals_1(charSequenceGet(_this__u8e3s4, get_lastIndex_1(_this__u8e3s4)), char, ignoreCase);
}
function requireNonNegativeLimit(limit) {
  // Inline function 'kotlin.require' call
  if (!(limit >= 0)) {
    var message = 'Limit must be non-negative, but was ' + limit;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function get_lastIndex_1(_this__u8e3s4) {
  return charSequenceLength(_this__u8e3s4) - 1 | 0;
}
function padStart_0(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  if (length < 0)
    throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
  if (length <= charSequenceLength(_this__u8e3s4))
    return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
  var sb = StringBuilder_init_$Create$(length);
  var inductionVariable = 1;
  var last = length - charSequenceLength(_this__u8e3s4) | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      sb.w6(padChar);
    }
     while (!(i === last));
  sb.h(_this__u8e3s4);
  return sb;
}
function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
  requireNonNegativeLimit(limit);
  var currentOffset = 0;
  var nextIndex = indexOf_3(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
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
    nextIndex = indexOf_3(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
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
function substring_2(_this__u8e3s4, range) {
  return toString_1(charSequenceSubSequence(_this__u8e3s4, range.f8(), range.g8() + 1 | 0));
}
function trim_0(_this__u8e3s4) {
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
function endsWith_1(_this__u8e3s4, suffix, ignoreCase) {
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
function lineSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function removeRange(_this__u8e3s4, startIndex, endIndex) {
  if (endIndex < startIndex)
    throw IndexOutOfBoundsException_init_$Create$_0('End index (' + endIndex + ') is less than start index (' + startIndex + ').');
  if (endIndex === startIndex)
    return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
  var sb = StringBuilder_init_$Create$(charSequenceLength(_this__u8e3s4) - (endIndex - startIndex | 0) | 0);
  // Inline function 'kotlin.text.appendRange' call
  sb.g7(_this__u8e3s4, 0, startIndex);
  // Inline function 'kotlin.text.appendRange' call
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  sb.g7(_this__u8e3s4, endIndex, endIndex_0);
  return sb;
}
function startsWith_1(_this__u8e3s4, prefix, ignoreCase) {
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
function indexOf_4(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
  last = last === VOID ? false : last;
  var indices = !last ? numberRangeToNumber(coerceAtLeast_0(startIndex, 0), coerceAtMost_0(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost_0(startIndex, get_lastIndex_1(_this__u8e3s4)), coerceAtLeast_0(endIndex, 0));
  var tmp;
  if (typeof _this__u8e3s4 === 'string') {
    tmp = typeof other === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var inductionVariable = indices.gb_1;
    var last_0 = indices.hb_1;
    var step = indices.ib_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
          return index;
      }
       while (!(index === last_0));
  } else {
    var inductionVariable_0 = indices.gb_1;
    var last_1 = indices.hb_1;
    var step_0 = indices.ib_1;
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
function trimEnd_0(_this__u8e3s4) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.text.trimEnd' call
    var inductionVariable = charSequenceLength(_this__u8e3s4) - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var p0 = charSequenceGet(_this__u8e3s4, index);
        if (!isWhitespace(p0)) {
          tmp$ret$1 = charSequenceSubSequence(_this__u8e3s4, 0, index + 1 | 0);
          break $l$block;
        }
      }
       while (0 <= inductionVariable);
    tmp$ret$1 = '';
  }
  return tmp$ret$1;
}
function lastIndexOf(_this__u8e3s4, char, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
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
    tmp = lastIndexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.lastIndexOf(str, startIndex);
  }
  return tmp;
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
  var inductionVariable = coerceAtLeast_0(startIndex, 0);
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
          if (equals_1(element, charAtIndex, ignoreCase)) {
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
function removeRange_0(_this__u8e3s4, range) {
  return removeRange(_this__u8e3s4, range.f8(), range.g8() + 1 | 0);
}
function calcNext_1($this) {
  if ($this.pb_1 < 0) {
    $this.nb_1 = 0;
    $this.qb_1 = null;
  } else {
    var tmp;
    var tmp_0;
    if ($this.sb_1.vb_1 > 0) {
      $this.rb_1 = $this.rb_1 + 1 | 0;
      tmp_0 = $this.rb_1 >= $this.sb_1.vb_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.pb_1 > charSequenceLength($this.sb_1.tb_1);
    }
    if (tmp) {
      $this.qb_1 = numberRangeToNumber($this.ob_1, get_lastIndex_1($this.sb_1.tb_1));
      $this.pb_1 = -1;
    } else {
      var match = $this.sb_1.wb_1($this.sb_1.tb_1, $this.pb_1);
      if (match == null) {
        $this.qb_1 = numberRangeToNumber($this.ob_1, get_lastIndex_1($this.sb_1.tb_1));
        $this.pb_1 = -1;
      } else {
        var index = match.z9();
        var length = match.aa();
        $this.qb_1 = until($this.ob_1, index);
        $this.ob_1 = index + length | 0;
        $this.pb_1 = $this.ob_1 + (length === 0 ? 1 : 0) | 0;
      }
    }
    $this.nb_1 = 1;
  }
}
function DelimitedRangesSequence$iterator$1(this$0) {
  this.sb_1 = this$0;
  this.nb_1 = -1;
  this.ob_1 = coerceIn(this$0.ub_1, 0, charSequenceLength(this$0.tb_1));
  this.pb_1 = this.ob_1;
  this.qb_1 = null;
  this.rb_1 = 0;
}
protoOf(DelimitedRangesSequence$iterator$1).k = function () {
  if (this.nb_1 === -1) {
    calcNext_1(this);
  }
  if (this.nb_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.qb_1;
  var result = tmp instanceof IntRange ? tmp : THROW_CCE();
  this.qb_1 = null;
  this.nb_1 = -1;
  return result;
};
protoOf(DelimitedRangesSequence$iterator$1).j = function () {
  if (this.nb_1 === -1) {
    calcNext_1(this);
  }
  return this.nb_1 === 1;
};
function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
  this.tb_1 = input;
  this.ub_1 = startIndex;
  this.vb_1 = limit;
  this.wb_1 = getNextMatch;
}
protoOf(DelimitedRangesSequence).i = function () {
  return new DelimitedRangesSequence$iterator$1(this);
};
function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
    return false;
  }
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals_1(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
        return false;
    }
     while (inductionVariable < length);
  return true;
}
function State() {
  this.xb_1 = 0;
  this.yb_1 = 1;
  this.zb_1 = 2;
}
var State_instance;
function State_getInstance() {
  return State_instance;
}
function LinesIterator(string) {
  this.ac_1 = string;
  this.bc_1 = 0;
  this.cc_1 = 0;
  this.dc_1 = 0;
  this.ec_1 = 0;
}
protoOf(LinesIterator).j = function () {
  if (!(this.bc_1 === 0)) {
    return this.bc_1 === 1;
  }
  if (this.ec_1 < 0) {
    this.bc_1 = 2;
    return false;
  }
  var _delimiterLength = -1;
  var _delimiterStartIndex = charSequenceLength(this.ac_1);
  var inductionVariable = this.cc_1;
  var last = charSequenceLength(this.ac_1);
  if (inductionVariable < last)
    $l$loop: do {
      var idx = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var c = charSequenceGet(this.ac_1, idx);
      if (c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13)) {
        _delimiterLength = c === _Char___init__impl__6a9atx(13) && (idx + 1 | 0) < charSequenceLength(this.ac_1) && charSequenceGet(this.ac_1, idx + 1 | 0) === _Char___init__impl__6a9atx(10) ? 2 : 1;
        _delimiterStartIndex = idx;
        break $l$loop;
      }
    }
     while (inductionVariable < last);
  this.bc_1 = 1;
  this.ec_1 = _delimiterLength;
  this.dc_1 = _delimiterStartIndex;
  return true;
};
protoOf(LinesIterator).k = function () {
  if (!this.j()) {
    throw NoSuchElementException_init_$Create$();
  }
  this.bc_1 = 0;
  var lastIndex = this.dc_1;
  var firstIndex = this.cc_1;
  this.cc_1 = this.dc_1 + this.ec_1 | 0;
  // Inline function 'kotlin.text.substring' call
  var this_0 = this.ac_1;
  return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
};
function lastIndexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (!ignoreCase && chars.length === 1) {
    tmp = typeof _this__u8e3s4 === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var char = single(chars);
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.lastIndexOf(str, startIndex);
  }
  var inductionVariable = coerceAtMost_0(startIndex, get_lastIndex_1(_this__u8e3s4));
  if (0 <= inductionVariable)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      var charAtIndex = charSequenceGet(_this__u8e3s4, index);
      var tmp$ret$4;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable_0 = 0;
        var last = chars.length;
        while (inductionVariable_0 < last) {
          var element = chars[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals_1(element, charAtIndex, ignoreCase)) {
            tmp$ret$4 = true;
            break $l$block;
          }
        }
        tmp$ret$4 = false;
      }
      if (tmp$ret$4)
        return index;
    }
     while (0 <= inductionVariable);
  return -1;
}
function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
  return function ($this$DelimitedRangesSequence, currentIndex) {
    // Inline function 'kotlin.let' call
    var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
    return it < 0 ? null : to(it, 1);
  };
}
function lineSequence$$inlined$Sequence$1($this_lineSequence) {
  this.fc_1 = $this_lineSequence;
}
protoOf(lineSequence$$inlined$Sequence$1).i = function () {
  return new LinesIterator(this.fc_1);
};
function MatchNamedGroupCollection() {
}
function UnsafeLazyImpl(initializer) {
  this.gc_1 = initializer;
  this.hc_1 = UNINITIALIZED_VALUE_instance;
}
protoOf(UnsafeLazyImpl).q1 = function () {
  if (this.hc_1 === UNINITIALIZED_VALUE_instance) {
    this.hc_1 = ensureNotNull(this.gc_1)();
    this.gc_1 = null;
  }
  var tmp = this.hc_1;
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(UnsafeLazyImpl).ic = function () {
  return !(this.hc_1 === UNINITIALIZED_VALUE_instance);
};
protoOf(UnsafeLazyImpl).toString = function () {
  return this.ic() ? toString_0(this.q1()) : 'Lazy value not initialized yet.';
};
function UNINITIALIZED_VALUE() {
}
var UNINITIALIZED_VALUE_instance;
function UNINITIALIZED_VALUE_getInstance() {
  return UNINITIALIZED_VALUE_instance;
}
function _Result___init__impl__xyqfz8(value) {
  return value;
}
function _Result___get_value__impl__bjfvqg($this) {
  return $this;
}
function _Result___get_isFailure__impl__jpiriv($this) {
  var tmp = _Result___get_value__impl__bjfvqg($this);
  return tmp instanceof Failure;
}
function Companion_10() {
}
var Companion_instance_10;
function Companion_getInstance_10() {
  return Companion_instance_10;
}
function Failure(exception) {
  this.jc_1 = exception;
}
protoOf(Failure).equals = function (other) {
  var tmp;
  if (other instanceof Failure) {
    tmp = equals(this.jc_1, other.jc_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Failure).hashCode = function () {
  return hashCode_0(this.jc_1);
};
protoOf(Failure).toString = function () {
  return 'Failure(' + this.jc_1.toString() + ')';
};
function createFailure(exception) {
  return new Failure(exception);
}
function Pair(first, second) {
  this.x9_1 = first;
  this.y9_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.x9_1) + ', ' + toString_0(this.y9_1) + ')';
};
protoOf(Pair).z9 = function () {
  return this.x9_1;
};
protoOf(Pair).aa = function () {
  return this.y9_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.x9_1 == null ? 0 : hashCode_0(this.x9_1);
  result = imul_0(result, 31) + (this.y9_1 == null ? 0 : hashCode_0(this.y9_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.x9_1, other.x9_1))
    return false;
  if (!equals(this.y9_1, other.y9_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function Triple(first, second, third) {
  this.kc_1 = first;
  this.lc_1 = second;
  this.mc_1 = third;
}
protoOf(Triple).toString = function () {
  return '(' + toString_0(this.kc_1) + ', ' + toString_0(this.lc_1) + ', ' + toString_0(this.mc_1) + ')';
};
protoOf(Triple).z9 = function () {
  return this.kc_1;
};
protoOf(Triple).aa = function () {
  return this.lc_1;
};
protoOf(Triple).nc = function () {
  return this.mc_1;
};
protoOf(Triple).hashCode = function () {
  var result = this.kc_1 == null ? 0 : hashCode_0(this.kc_1);
  result = imul_0(result, 31) + (this.lc_1 == null ? 0 : hashCode_0(this.lc_1)) | 0;
  result = imul_0(result, 31) + (this.mc_1 == null ? 0 : hashCode_0(this.mc_1)) | 0;
  return result;
};
protoOf(Triple).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Triple))
    return false;
  if (!equals(this.kc_1, other.kc_1))
    return false;
  if (!equals(this.lc_1, other.lc_1))
    return false;
  if (!equals(this.mc_1, other.mc_1))
    return false;
  return true;
};
var Appliance_OVEN_instance;
var Appliance_BLENDER_instance;
var Appliance_STEAMER_instance;
var Appliance_GRILL_instance;
var Appliance_WAFFLE_instance;
var Appliance_FONDUE_instance;
var Appliance_SPAETZLE_instance;
function Companion_11() {
}
protoOf(Companion_11).oc = function (steps) {
  var text = joinToString_0(steps, ' ');
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_entries();
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.uc_1.u7(text)) {
      destination.g(element);
    }
  }
  return toSet_0(destination);
};
var Companion_instance_11;
function Companion_getInstance_11() {
  return Companion_instance_11;
}
function values() {
  return [Appliance_OVEN_getInstance(), Appliance_BLENDER_getInstance(), Appliance_STEAMER_getInstance(), Appliance_GRILL_getInstance(), Appliance_WAFFLE_getInstance(), Appliance_FONDUE_getInstance(), Appliance_SPAETZLE_getInstance()];
}
function get_entries() {
  if ($ENTRIES == null)
    $ENTRIES = enumEntries(values());
  return $ENTRIES;
}
var Appliance_entriesInitialized;
function Appliance_initEntries() {
  if (Appliance_entriesInitialized)
    return Unit_instance;
  Appliance_entriesInitialized = true;
  Appliance_OVEN_instance = new Appliance('OVEN', 0, 'Backofen', 'Oven', 'an oven', Regex_init_$Create$('ofen|backblech|\\bblech|\xB0c|\xFCberbacken|gratinier|auflaufform|springform|cakeform|muffinform|\\boven|baking (sheet|tray|dish)|\\bbake[sd]?\\b|gratin', RegexOption_IGNORE_CASE_getInstance()));
  Appliance_BLENDER_instance = new Appliance('BLENDER', 1, 'Mixer / Stabmixer', 'Blender', 'a blender or hand blender', Regex_init_$Create$('p\xFCrier|\\bmixer|\\bmixen|smoothie|\\bpur\xE9e?\\b|\\bblend', RegexOption_IGNORE_CASE_getInstance()));
  Appliance_STEAMER_instance = new Appliance('STEAMER', 2, 'D\xE4mpfeinsatz / Steamer', 'Steamer', 'a steamer basket', Regex_init_$Create$('d\xE4mpf|\\bsteam(ed|er)?\\b', RegexOption_IGNORE_CASE_getInstance()));
  Appliance_GRILL_instance = new Appliance('GRILL', 3, 'Grill / Grillpfanne', 'Grill / griddle pan', 'a grill or griddle pan', Regex_init_$Create$('(?:^|[^n]|(?:^|[^e])n|(?:^|[^f])en|(?:^|[^o])fen)grill(?!k\xE4se)', RegexOption_IGNORE_CASE_getInstance()));
  Appliance_WAFFLE_instance = new Appliance('WAFFLE', 4, 'Waffeleisen', 'Waffle iron', 'a waffle iron', Regex_init_$Create$('waffeleisen|waffle iron', RegexOption_IGNORE_CASE_getInstance()));
  Appliance_FONDUE_instance = new Appliance('FONDUE', 5, 'Fondue-Caquelon', 'Fondue pot', 'a fondue pot', Regex_init_$Create$('caquelon|fondue pot', RegexOption_IGNORE_CASE_getInstance()));
  Appliance_SPAETZLE_instance = new Appliance('SPAETZLE', 6, 'Sp\xE4tzlisieb / -hobel', 'Spaetzle maker', 'a spaetzle maker', Regex_init_$Create$('sp\xE4tzlisieb|sp\xE4tzlihobel|sp\xE4tzlepresse|spaetzle maker', RegexOption_IGNORE_CASE_getInstance()));
}
var $ENTRIES;
function Appliance(name, ordinal, de, en, prompt, pattern) {
  Enum.call(this, name, ordinal);
  this.rc_1 = de;
  this.sc_1 = en;
  this.tc_1 = prompt;
  this.uc_1 = pattern;
}
function Appliance_OVEN_getInstance() {
  Appliance_initEntries();
  return Appliance_OVEN_instance;
}
function Appliance_BLENDER_getInstance() {
  Appliance_initEntries();
  return Appliance_BLENDER_instance;
}
function Appliance_STEAMER_getInstance() {
  Appliance_initEntries();
  return Appliance_STEAMER_instance;
}
function Appliance_GRILL_getInstance() {
  Appliance_initEntries();
  return Appliance_GRILL_instance;
}
function Appliance_WAFFLE_getInstance() {
  Appliance_initEntries();
  return Appliance_WAFFLE_instance;
}
function Appliance_FONDUE_getInstance() {
  Appliance_initEntries();
  return Appliance_FONDUE_instance;
}
function Appliance_SPAETZLE_getInstance() {
  Appliance_initEntries();
  return Appliance_SPAETZLE_instance;
}
function Companion_12() {
}
protoOf(Companion_12).vc = function (y, m) {
  switch (m) {
    case 2:
      return (y % 4 | 0) === 0 && (!((y % 100 | 0) === 0) || (y % 400 | 0) === 0) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
};
protoOf(Companion_12).wc = function (y, m, d) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!((1 <= m ? m <= 12 : false) && (1 <= d ? d <= this.vc(y, m) : false))) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var a = m <= 2 ? y - 1 | 0 : y;
  // Inline function 'kotlin.floorDiv' call
  var q = a / 400 | 0;
  if ((a ^ 400) < 0 && !(imul_0(q, 400) === a)) {
    q = q - 1 | 0;
  }
  var era = q;
  var yoe = a - imul_0(era, 400) | 0;
  var doy = (((imul_0(153, m > 2 ? m - 3 | 0 : m + 9 | 0) + 2 | 0) / 5 | 0) + d | 0) - 1 | 0;
  return new LocalDate(((((imul_0(era, 146097) + imul_0(yoe, 365) | 0) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) + doy | 0) - 719468 | 0);
};
protoOf(Companion_12).xc = function () {
  // Inline function 'kotlin.let' call
  var it = new Date();
  return Companion_instance_12.wc(it.getFullYear(), it.getMonth() + 1 | 0, it.getDate());
};
protoOf(Companion_12).yc = function (t) {
  // Inline function 'kotlin.let' call
  var it = split(t, charArrayOf([_Char___init__impl__6a9atx(45)]));
  return Companion_instance_12.wc(toInt(it.m(0)), toInt(it.m(1)), toInt(it.m(2)));
};
var Companion_instance_12;
function Companion_getInstance_12() {
  return Companion_instance_12;
}
function LocalDate(epochDay) {
  this.zc_1 = epochDay;
  var z = this.zc_1 + 719468 | 0;
  // Inline function 'kotlin.floorDiv' call
  var q = z / 146097 | 0;
  if ((z ^ 146097) < 0 && !(imul_0(q, 146097) === z)) {
    q = q - 1 | 0;
  }
  var era = q;
  var doe = z - imul_0(era, 146097) | 0;
  var yoe = (((doe - (doe / 1460 | 0) | 0) + (doe / 36524 | 0) | 0) - (doe / 146096 | 0) | 0) / 365 | 0;
  var doy = doe - ((imul_0(365, yoe) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) | 0;
  var mp = (imul_0(5, doy) + 2 | 0) / 153 | 0;
  this.cd_1 = (doy - ((imul_0(153, mp) + 2 | 0) / 5 | 0) | 0) + 1 | 0;
  this.bd_1 = mp < 10 ? mp + 3 | 0 : mp - 9 | 0;
  this.ad_1 = (yoe + imul_0(era, 400) | 0) + (this.bd_1 <= 2 ? 1 : 0) | 0;
}
protoOf(LocalDate).dd = function (n) {
  return new LocalDate(this.zc_1 + convertToInt(n) | 0);
};
protoOf(LocalDate).ed = function (n) {
  // Inline function 'kotlin.Long.times' call
  var tmp$ret$0 = multiply(n, fromInt(7));
  return this.dd(tmp$ret$0);
};
protoOf(LocalDate).fd = function (n) {
  var m = ((imul_0(this.ad_1, 12) + this.bd_1 | 0) - 1 | 0) + convertToInt(n) | 0;
  var tmp = Companion_instance_12;
  // Inline function 'kotlin.floorDiv' call
  var q = m / 12 | 0;
  if ((m ^ 12) < 0 && !(imul_0(q, 12) === m)) {
    q = q - 1 | 0;
  }
  var tmp_0 = q;
  // Inline function 'kotlin.mod' call
  var r = m % 12 | 0;
  var tmp_1 = (r + (12 & ((r ^ 12) & (r | (-r | 0))) >> 31) | 0) + 1 | 0;
  var tmp0 = this.cd_1;
  var tmp_2 = Companion_instance_12;
  // Inline function 'kotlin.floorDiv' call
  var q_0 = m / 12 | 0;
  if ((m ^ 12) < 0 && !(imul_0(q_0, 12) === m)) {
    q_0 = q_0 - 1 | 0;
  }
  var tmp_3 = q_0;
  // Inline function 'kotlin.mod' call
  var r_0 = m % 12 | 0;
  var tmp$ret$3 = r_0 + (12 & ((r_0 ^ 12) & (r_0 | (-r_0 | 0))) >> 31) | 0;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = tmp_2.vc(tmp_3, tmp$ret$3 + 1 | 0);
  var tmp$ret$4 = Math.min(tmp0, b);
  return tmp.wc(tmp_0, tmp_1, tmp$ret$4);
};
protoOf(LocalDate).gd = function (n) {
  // Inline function 'kotlin.Long.times' call
  var tmp$ret$0 = multiply(n, fromInt(12));
  return this.fd(tmp$ret$0);
};
protoOf(LocalDate).hd = function (adjust) {
  return adjust(this);
};
protoOf(LocalDate).id = function () {
  // Inline function 'kotlin.mod' call
  var r = (this.zc_1 + 3 | 0) % 7 | 0;
  var tmp$ret$0 = r + (7 & ((r ^ 7) & (r | (-r | 0))) >> 31) | 0;
  return new DayOfWeek(tmp$ret$0 + 1 | 0);
};
protoOf(LocalDate).jd = function (other) {
  return fromInt(other.zc_1 - this.zc_1 | 0);
};
protoOf(LocalDate).kd = function (other) {
  return compareTo(this.zc_1, other.zc_1);
};
protoOf(LocalDate).d = function (other) {
  return this.kd(other instanceof LocalDate ? other : THROW_CCE());
};
protoOf(LocalDate).equals = function (other) {
  var tmp;
  if (other instanceof LocalDate) {
    tmp = other.zc_1 === this.zc_1;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(LocalDate).hashCode = function () {
  return this.zc_1;
};
protoOf(LocalDate).toString = function () {
  return '' + this.ad_1 + '-' + padStart(this.bd_1.toString(), 2, _Char___init__impl__6a9atx(48)) + '-' + padStart(this.cd_1.toString(), 2, _Char___init__impl__6a9atx(48));
};
function Companion_13() {
}
protoOf(Companion_13).ld = function (n) {
  return new DayOfWeek(n);
};
var Companion_instance_13;
function Companion_getInstance_13() {
  return Companion_instance_13;
}
function DayOfWeek(value) {
  this.md_1 = value;
}
protoOf(DayOfWeek).toString = function () {
  return 'DayOfWeek(value=' + this.md_1 + ')';
};
protoOf(DayOfWeek).hashCode = function () {
  return this.md_1;
};
protoOf(DayOfWeek).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof DayOfWeek))
    return false;
  if (!(this.md_1 === other.md_1))
    return false;
  return true;
};
function Companion_14() {
}
protoOf(Companion_14).nd = function (y, m) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(1 <= m ? m <= 12 : false)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return new YearMonth(y, m);
};
var Companion_instance_14;
function Companion_getInstance_14() {
  return Companion_instance_14;
}
function YearMonth(y, m) {
  this.od_1 = y;
  this.pd_1 = m;
}
protoOf(YearMonth).qd = function () {
  return Companion_instance_12.wc(this.od_1, this.pd_1, Companion_instance_12.vc(this.od_1, this.pd_1));
};
function DAYS() {
}
protoOf(DAYS).rd = function (a, b) {
  return a.jd(b);
};
var DAYS_instance;
function DAYS_getInstance() {
  return DAYS_instance;
}
function TemporalAdjusters$next$lambda($d) {
  return function (t) {
    // Inline function 'kotlin.mod' call
    var r = (($d.md_1 - t.id().md_1 | 0) + 6 | 0) % 7 | 0;
    var tmp$ret$0 = r + (7 & ((r ^ 7) & (r | (-r | 0))) >> 31) | 0;
    return t.dd(fromInt(tmp$ret$0 + 1 | 0));
  };
}
function TemporalAdjusters() {
}
protoOf(TemporalAdjusters).sd = function (d) {
  return TemporalAdjusters$next$lambda(d);
};
var TemporalAdjusters_instance;
function TemporalAdjusters_getInstance() {
  return TemporalAdjusters_instance;
}
function kindOfWords($this, text) {
  // Inline function 'kotlin.text.replace' call
  var tmp0 = $this.ud_1.z7(text, ' ');
  // Inline function 'kotlin.text.replace' call
  var tmp0_0 = $this.wd_1.z7(tmp0, 'salad');
  // Inline function 'kotlin.text.replace' call
  var tmp0_1 = $this.yd_1.z7(tmp0_0, 'crab');
  var tmp2 = $this.xd_1;
  // Inline function 'kotlin.text.replace' call
  var replacement = 'mushrooms';
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$5 = tmp2.z7(tmp0_1, replacement).toLowerCase();
  var plain = replace(tmp$ret$5, '\xDF', 'ss');
  var found = toList_1($this.ae_1.x7(plain));
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(found, 10));
  var _iterator__ex2g4s = found.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$6 = item.q1();
    destination.g(tmp$ret$6);
  }
  var words = destination;
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_indices(found);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.gb_1;
  var last = this_0.hb_1;
  if (inductionVariable <= last)
    do {
      var item_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var i = item_0;
      var tmp;
      if (i > 0) {
        // Inline function 'kotlin.let' call
        var it = substring(plain, found.m(i - 1 | 0).b8().hb_1 + 1 | 0, found.m(i).b8().gb_1);
        tmp = isBlank(it) || it === '-';
      } else {
        tmp = false;
      }
      var tmp$ret$11 = tmp;
      destination_0.g(tmp$ret$11);
    }
     while (!(item_0 === last));
  var joined = destination_0;
  var kind = Diet_VEGAN_getInstance();
  var iterator = words.i();
  var index = 0;
  $l$loop: while (iterator.j()) {
    var i_0 = index;
    index = index + 1 | 0;
    var w = iterator.k();
    var k = $this.vd_1.n(w) ? i_0 === get_lastIndex_0(words) && words.l() <= 4 ? Diet_MEAT_getInstance() : Diet_VEGAN_getInstance() : wordKind($this, w);
    var tmp_0;
    if (k.equals(Diet_VEGAN_getInstance()) || replaced($this, words, joined, i_0)) {
      tmp_0 = true;
    } else {
      var tmp_1;
      if (!k.equals(Diet_VEGETARIAN_getInstance())) {
        var tmp0_safe_receiver = getOrNull_0(words, i_0 - 1 | 0);
        tmp_1 = (tmp0_safe_receiver == null ? null : startsWith(tmp0_safe_receiver, 'vegetari')) === true;
      } else {
        tmp_1 = false;
      }
      tmp_0 = tmp_1;
    }
    if (tmp_0)
      continue $l$loop;
    if (k.y1_1 < kind.y1_1)
      kind = k;
  }
  return kind;
}
function wordKind($this, w) {
  return $this.ie_1.u7(w) ? Diet_VEGAN_getInstance() : $this.zd_1.u7(w) ? Diet_FISH_getInstance() : $this.je_1.n(w) || $this.ke_1.u7(w) ? Diet_MEAT_getInstance() : $this.le_1.n(w) || $this.me_1.u7(w) ? Diet_FISH_getInstance() : $this.ne_1.n(w) || $this.oe_1.u7(w) ? Diet_VEGETARIAN_getInstance() : Diet_VEGAN_getInstance();
}
function replaced($this, words, joined, i) {
  if (joined.m(i) && $this.he_1.u7(words.m(i - 1 | 0)) && !$this.de_1.n(words.m(i)))
    return true;
  var tmp;
  if (getOrNull_0(joined, i + 1 | 0) === true && $this.ge_1.u7(words.m(i + 1 | 0))) {
    tmp = true;
  } else {
    var tmp_0;
    var tmp0_safe_receiver = getOrNull_0(words, i + 1 | 0);
    var tmp_1;
    if (tmp0_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = startsWith(tmp0_safe_receiver, 'vegan');
    }
    if (tmp_1 === true) {
      tmp_0 = getOrNull_0(joined, i + 1 | 0) === false;
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  if (tmp)
    return true;
  var v = i;
  while (v > 0 && (i - v | 0) < 4 && joined.m(v) && !$this.ee_1.n(words.m(v))) {
    v = v - 1 | 0;
    if ($this.fe_1.u7(words.m(v)))
      return true;
  }
  var j = i - 1 | 0;
  while (j >= 0 && (i - j | 0) <= 6) {
    if ($this.be_1.n(words.m(j)))
      return true;
    if (!$this.ce_1.n(words.m(j)) && wordKind($this, words.m(j)).equals(Diet_VEGAN_getInstance()))
      return false;
    j = j - 1 | 0;
  }
  return false;
}
function set($this, s) {
  return toHashSet(split(s, charArrayOf([_Char___init__impl__6a9atx(32)])));
}
function DietGuard() {
  DietGuard_instance = this;
  this.td_1 = Regex_init_$Create$_0('vegan|vegetable|gem\xFCse|vegi|vegetari|veggie|plant|pflanz|soja|soy|tofu|seitan|lupin|quorn|fleischersatz|fleischlos|meatless|meat-free');
  this.ud_1 = Regex_init_$Create$_0('[\xAB\u201E"\u201C][^\xAB\xBB\u201E\u201C\u201D"]{1,30}[\xBB\u201C\u201D"]');
  this.vd_1 = setOf_0(['hack', 'gehacktes', 'ghackets', 'mince', 'rind']);
  this.wd_1 = Regex_init_$Create$("lamb['\u2019]s lettuce", RegexOption_IGNORE_CASE_getInstance());
  this.xd_1 = Regex_init_$Create$('king oyster', RegexOption_IGNORE_CASE_getInstance());
  this.yd_1 = Regex_init_$Create$('crab ?meat', RegexOption_IGNORE_CASE_getInstance());
  this.zd_1 = Regex_init_$Create$_0('^(fisch|lachs|thunfisch|krebs|krabben|garnelen|crevetten)-?.');
  this.ae_1 = Regex_init_$Create$_0('\\p{L}+');
  this.be_1 = setOf_0(['ohne', 'statt', 'anstatt', 'anstelle', 'without', 'no', 'not', 'instead', 'kein', 'keine', 'like', 'wie']);
  this.ce_1 = setOf_0(['und', 'oder', 'and', 'or', 'of', 'von', 'jede', 'any', 'tierische', 'tierischen']);
  this.de_1 = setOf_0(['honig', 'honey']);
  this.ee_1 = setOf_0(['mit', 'with', 'dazu', 'auf', 'on']);
  this.fe_1 = Regex_init_$Create$_0('^(vegan|pflanzlich|plant)');
  this.ge_1 = Regex_init_$Create$_0('^(vegan|alternativ|substitut|ersatz|replacement|replacer|mushroom|spice|gew\xFCrz|art$|style$|free$|frei$|fragrant)');
  this.he_1 = Regex_init_$Create$_0('^(vegan|based$|pflanz|plant|vegi$|veggie|soja|soy|hafer|oat$|mandel|almond|kokos|coconut|reis$|rice$|cashew|erdnuss|peanut|nut$|nuss|hazelnut|walnut|erbsen|kakao|cocoa|shea|jackfruit|tofu|seitan|lupinen|sunflower|cauliflower|celeriac|cabbage|mushroom|lentil|aubergine|eggplant|cowboy|nice$|blumenkohl|rotkohl|rotkabis|gem\xFCse|sellerie|linsen|pilz)');
  this.ie_1 = Regex_init_$Create$_0('vegan|vegi|veggie|pflanz|^(soja|hafer|mandel|kokos|reis|cashew|erdnuss|kakao|nuss|haselnuss|dinkel|erbsen|lupinen|apfel|sesam|k\xFCrbiskern|oat|soy)-?(milch|drink|rahm|sahne|butter|mus|joghurt|jogurt|quark|creme|cuisine|hack|geschnetzel|schnitzel|k\xE4se)|butternuss|butternut|butterkohl|buttersalat|butterlettuce|honigmelone|honeydew|fruchtfleisch|eierschw|eierpflaum|eiertomat|austernpilz|austernseitl|muschelnudel|muschelpasta|fischerin|fleischtomat|fleischlos|fleischersatz|eiweissbrot|milchs\xE4ure|milchig|k\xE4sig|buttrig|eggplant|buttery|creamy|meatless|eierfrucht|bauchig|lachsfarb|leberwurstbaum|milchfrei|eifrei|palatschink|zucchinifleisch|k\xFCrbisfleisch|milchreis|rahmig|gew\xFCrz|-art$|artischock|zucchettifleisch|k\xE4sekuchengew\xFCrz|frucht');
  this.je_1 = set(this, 'ochsenschwanz oxtail wachtel wachteln quail quails perlhuhn roastbeef rumpsteak rumpsteaks beefburger ossobuco pastrami salsiccia chipolata chipolatas salsiz cabanossi s\xFClze kutteln tripe fasan pheasant sucuk kielbasa morcilla ente enten reh wildbret kalb kalbs rinds rinder ham spareribs ribs kassler kasseler beef veal pork lamb lambs mutton chicken turkey duck goose gans bacon sausage sausages salami steak steaks meat meatball meatballs gelatine gelatin speck huhn hahn pute puten trute lardons merguez chorizo prosciutto pancetta guanciale nduja schmalz lard leber liver bresaola coppa mortadella cervelat landj\xE4ger mostbr\xF6ckli kebab gyros poultry venison rabbit kaninchen hirsch');
  this.ke_1 = Regex_init_$Create$_0('fleisch|poulet|h\xFChn|h\xE4hnchen|h\xFChner|gefl\xFCgel|schinken|wurst|w\xFCrst|^schwein|^kalbs|^rinds|^rinder|^rindfl|^wild(fleisch|ragout|pfeffer|schwein|gulasch)|^lamm|^enten|^truthahn|^puten|^truten|^g\xE4nse|^hirsch|^reh(r\xFCcken|pfeffer|schnitzel|ragout)|speck|^bacon|salami|chorizo|hackfleisch|hackt\xE4tsch|frikadelle|b\xFCndnerfl|hackb[a\xE4]ll|cervelat|gelatine|bratspeck|leberk\xE4se|entrec|cordon');
  this.le_1 = set(this, 'heilbutt halibut karpfen carp hecht pike seezunge scholle plaice turbot steinbutt monkfish seeteufel saibling tilapia aal eel rollmops matjes hake seehecht flunder flounder barsch wolfsbarsch rotbarsch sprotten sprats crayfish flusskrebse bacalao bottarga fish fisch thon tuna salmon shrimp shrimps prawn prawns cod trout herring mackerel anchovy anchovies sardine sardines squid octopus mussel mussels clam clams crab lobster oyster oysters scallop scallops surimi kaviar caviar bonito dashi egli zander felchen dorsch seelachs sushi-fisch seafood pangasius dorade bream bass');
  this.me_1 = Regex_init_$Create$_0('fisch|lachs|forelle|^sardelle|^sardine|crevette|garnele|krabbe|^krebs|hummer|^miesmuschel|^venusmuschel|^jakobsmuschel|^muscheln?$|^austern|kabeljau|^hering|^makrele|calamar|oktopus|^thunf|meeresfr|^anchov|scampi|worcester');
  this.ne_1 = set(this, 'ei eier egg eggs milch milk rahm sahne cream k\xE4se cheese butter honig honey quark joghurt jogurt yogurt yoghurt feta ghee skyr molke whey casein brie paneer halloumi mozzarella parmesan pecorino ricotta mascarpone gruy\xE8re gorgonzola burrata sbrinz emmentaler raclette camembert appenzeller mayonnaise mayo cheddar tilsiter obers schmand topfen omelett omelette omelettes labneh kefir buttermilk custard stracciatella taleggio provolone manchego greyerzer glace vanillesauce meringue meringues fra\xEEche fraiche');
  this.oe_1 = Regex_init_$Create$_0('honig|^eier|(spiegel|r\xFChr|brat|h\xFChner|wachtel|koch|fr\xFChst\xFCcks)-?ei(er)?$|eigelb|eiweiss|eischnee|k\xE4se|butter$|^butter|milch$|^milch|rahm$|rahm-|^rahm|sahne|quark$|joghurt|jogurt|mozzarella|parmesan|cr\xE8me-fra|halloumi|ricotta|mascarpone|feta$|^feta|gruy\xE8re|gorgonzola|mayonnaise|vanilleglace|vanilleeis|eiscreme|rahmglace');
}
protoOf(DietGuard).pe = function (texts) {
  var kind = Diet_VEGAN_getInstance();
  var _iterator__ex2g4s = texts.i();
  while (_iterator__ex2g4s.j()) {
    var t = _iterator__ex2g4s.k();
    var k = this.qe(t);
    if (k.y1_1 < kind.y1_1)
      kind = k;
  }
  return kind;
};
protoOf(DietGuard).qe = function (anyLanguage) {
  var name = Lang_getInstance().of(anyLanguage);
  var words = kindOfWords(this, name);
  var tmp0_elvis_lhs = name.length < 60 ? FoodLexicon_getInstance().gg(name) : null;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return words;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var food = tmp;
  var tmp0 = listOf_0([words, kindOfWords(this, food.ig_1), kindOfWords(this, food.lg_1)]);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.minBy' call
    var iterator = tmp0.i();
    if (!iterator.j())
      throw NoSuchElementException_init_$Create$();
    var minElem = iterator.k();
    if (!iterator.j()) {
      tmp$ret$0 = minElem;
      break $l$block;
    }
    var minValue = minElem.y1_1;
    do {
      var e = iterator.k();
      var v = e.y1_1;
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.j());
    tmp$ret$0 = minElem;
  }
  var both = tmp$ret$0;
  var tmp_0;
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$4 = (food.ig_1 + ' ' + food.lg_1).toLowerCase();
  if (this.td_1.u7(tmp$ret$4)) {
    tmp_0 = both.y1_1 < Diet_VEGETARIAN_getInstance().y1_1 ? Diet_VEGETARIAN_getInstance() : both;
  } else {
    if (contains_1(Companion_getInstance_18().ng_1, food.hg_1)) {
      tmp_0 = Diet_FISH_getInstance();
    } else {
      if (contains_1(Companion_getInstance_18().mg_1, food.hg_1)) {
        tmp_0 = Diet_MEAT_getInstance();
      } else {
        tmp_0 = both;
      }
    }
  }
  return tmp_0;
};
protoOf(DietGuard).og = function (text, diet) {
  return diet.equals(Diet_MEAT_getInstance()) || diet.sg(this.qe(text));
};
var DietGuard_instance;
function DietGuard_getInstance() {
  if (DietGuard_instance == null)
    new DietGuard();
  return DietGuard_instance;
}
function date($this, d, m, y) {
  // Inline function 'kotlin.runCatching' call
  var tmp;
  try {
    var tmp_0 = Companion_instance_12;
    // Inline function 'kotlin.let' call
    var it = toInt(y);
    var tmp$ret$1 = it < 100 ? 2000 + it | 0 : it;
    // Inline function 'kotlin.Companion.success' call
    var value = tmp_0.wc(tmp$ret$1, toInt(m), toInt(d));
    tmp = _Result___init__impl__xyqfz8(value);
  } catch ($p) {
    var tmp_1;
    if ($p instanceof Error) {
      var e = $p;
      // Inline function 'kotlin.Companion.failure' call
      tmp_1 = _Result___init__impl__xyqfz8(createFailure(e));
    } else {
      throw $p;
    }
    tmp = tmp_1;
  }
  // Inline function 'kotlin.Result.getOrNull' call
  var this_0 = tmp;
  var tmp_2;
  if (_Result___get_isFailure__impl__jpiriv(this_0)) {
    tmp_2 = null;
  } else {
    var tmp_3 = _Result___get_value__impl__bjfvqg(this_0);
    tmp_2 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
  }
  return tmp_2;
}
function endOf($this, month, year) {
  // Inline function 'kotlin.runCatching' call
  var tmp;
  try {
    // Inline function 'kotlin.Companion.success' call
    var value = Companion_instance_14.nd(year, month).qd();
    tmp = _Result___init__impl__xyqfz8(value);
  } catch ($p) {
    var tmp_0;
    if ($p instanceof Error) {
      var e = $p;
      // Inline function 'kotlin.Companion.failure' call
      tmp_0 = _Result___init__impl__xyqfz8(createFailure(e));
    } else {
      throw $p;
    }
    tmp = tmp_0;
  }
  // Inline function 'kotlin.Result.getOrNull' call
  var this_0 = tmp;
  var tmp_1;
  if (_Result___get_isFailure__impl__jpiriv(this_0)) {
    tmp_1 = null;
  } else {
    var tmp_2 = _Result___get_value__impl__bjfvqg(this_0);
    tmp_1 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
  }
  return tmp_1;
}
function next($this, d, m, today) {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = numberRangeToNumber(-1, 1);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var inductionVariable = tmp0.gb_1;
  var last = tmp0.hb_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = element;
      // Inline function 'kotlin.runCatching' call
      Expiry_getInstance();
      var tmp;
      try {
        // Inline function 'kotlin.Companion.success' call
        var value = Companion_instance_12.wc(today.ad_1 + it | 0, m, d);
        tmp = _Result___init__impl__xyqfz8(value);
      } catch ($p) {
        var tmp_0;
        if ($p instanceof Error) {
          var e = $p;
          // Inline function 'kotlin.Companion.failure' call
          tmp_0 = _Result___init__impl__xyqfz8(createFailure(e));
        } else {
          throw $p;
        }
        tmp = tmp_0;
      }
      // Inline function 'kotlin.Result.getOrNull' call
      var this_0 = tmp;
      var tmp_1;
      if (_Result___get_isFailure__impl__jpiriv(this_0)) {
        tmp_1 = null;
      } else {
        var tmp_2 = _Result___get_value__impl__bjfvqg(this_0);
        tmp_1 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
      }
      var tmp0_safe_receiver = tmp_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.g(tmp0_safe_receiver);
      }
    }
     while (!(element === last));
  var near = destination;
  var tmp$ret$13;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = near.i();
    while (_iterator__ex2g4s.j()) {
      var element_0 = _iterator__ex2g4s.k();
      if (compare(DAYS_instance.rd(today, element_0), new Long(-30, -1)) >= 0) {
        tmp$ret$13 = element_0;
        break $l$block;
      }
    }
    tmp$ret$13 = null;
  }
  return tmp$ret$13;
}
function Speech(text, dates) {
  this.tg_1 = text;
  this.ug_1 = dates;
}
function Said(date, about, all) {
  this.vg_1 = date;
  this.wg_1 = about;
  this.xg_1 = all;
}
function sentenceStart($this, t, before) {
  var tmp0_safe_receiver = lastOrNull_0($this.rh_1.x7(substring(t, 0, before)));
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = tmp0_safe_receiver.b8().hb_1 + 1 | 0;
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function sentenceEnd($this, t, from) {
  var tmp0_safe_receiver = $this.rh_1.s7(t, from);
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.b8();
  var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.gb_1;
  return tmp2_elvis_lhs == null ? t.length : tmp2_elvis_lhs;
}
function clean($this, t) {
  // Inline function 'kotlin.text.replace' call
  var tmp0 = $this.oh_1.z7(t, ' ');
  // Inline function 'kotlin.text.replace' call
  var tmp0_0 = Regex_init_$Create$_0('(?<!\\p{L})(?:alle|alles|beide|beides)\\s*[,:]?\\s*$').z7(tmp0, ' ');
  // Inline function 'kotlin.text.replace' call
  var tmp0_1 = Regex_init_$Create$_0('^\\s*(?:ab(?!\\p{L})|haltbar|[,.:]+)').z7(tmp0_0, ' ');
  // Inline function 'kotlin.text.replace' call
  var tmp$ret$3 = Regex_init_$Create$_0('\\s+').z7(tmp0_1, ' ');
  return trim(tmp$ret$3, charArrayOf([_Char___init__impl__6a9atx(32), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(58)]));
}
function spoken($this, kind, g, today) {
  var tmp;
  switch (kind) {
    case 0:
      tmp = dayMonth($this, g.m(1), getValue($this.yg_1, g.m(2)), g.m(3), today);
      break;
    case 1:
      tmp = dayMonth($this, g.m(2), getValue($this.yg_1, g.m(1)), g.m(3), today);
      break;
    case 2:
      // Inline function 'kotlin.takeIf' call

      var this_0 = toInt(g.m(2));
      var tmp_0;
      if (1 <= this_0 ? this_0 <= 12 : false) {
        tmp_0 = this_0;
      } else {
        tmp_0 = null;
      }

      var tmp1_safe_receiver = tmp_0;
      var tmp_1;
      if (tmp1_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = dayMonth(Expiry_getInstance(), g.m(1), tmp1_safe_receiver, g.m(3), today);
      }

      tmp = tmp_1;
      break;
    case 3:
      var tmp2_elvis_lhs = $this.yg_1.t1(g.m(2));
      var month = tmp2_elvis_lhs == null ? today.bd_1 : tmp2_elvis_lhs;
      var tmp3_elvis_lhs = toIntOrNull(g.m(3));
      var year = tmp3_elvis_lhs == null ? month < today.bd_1 ? today.ad_1 + 1 | 0 : today.ad_1 : tmp3_elvis_lhs;
      switch (g.m(1)) {
        case 'anfang':
        case 'early':
          tmp = Companion_instance_12.wc(year, month, 5);
          break;
        case 'mitte':
        case 'mid':
          tmp = Companion_instance_12.wc(year, month, 15);
          break;
        default:
          tmp = endOf($this, month, year);
          break;
      }

      break;
    case 4:
      tmp = endOf($this, getValue($this.yg_1, g.m(1)), toInt(g.m(2)));
      break;
    case 5:
      var tmp5_subject = g.m(1);
      tmp = today.dd(tmp5_subject === 'heute' || (tmp5_subject === 'h\xFCt' || tmp5_subject === 'today') ? new Long(0, 0) : tmp5_subject === 'morgen' || (tmp5_subject === 'morn' || tmp5_subject === 'tomorrow') ? new Long(1, 0) : new Long(2, 0));
      break;
    case 6:
      var tmp6_elvis_lhs = toIntOrNull(g.m(1));
      var tmp7_safe_receiver = tmp6_elvis_lhs == null ? $this.nh_1.t1(g.m(1)) : tmp6_elvis_lhs;
      var tmp8_safe_receiver = tmp7_safe_receiver == null ? null : fromInt(tmp7_safe_receiver);
      var tmp_2;
      if (tmp8_safe_receiver == null) {
        tmp_2 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_2 = startsWith(g.m(2), 't') || startsWith(g.m(2), 'd') ? today.dd(tmp8_safe_receiver) : startsWith(g.m(2), 'w') ? today.ed(tmp8_safe_receiver) : startsWith(g.m(2), 'm') ? today.fd(tmp8_safe_receiver) : today.gd(tmp8_safe_receiver);
      }

      tmp = tmp_2;
      break;
    case 7:
      var tmp_3 = TemporalAdjusters_instance;
      var tmp_4 = Companion_instance_13;
      var tmp0 = $this.kh_1;
      var tmp$ret$7;
      $l$block: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index = 0;
        var _iterator__ex2g4s = tmp0.i();
        while (_iterator__ex2g4s.j()) {
          var item = _iterator__ex2g4s.k();
          if (split(item, charArrayOf([_Char___init__impl__6a9atx(124)])).n(g.m(2))) {
            tmp$ret$7 = index;
            break $l$block;
          }
          index = index + 1 | 0;
        }
        tmp$ret$7 = -1;
      }

      tmp = today.hd(tmp_3.sd(tmp_4.ld(tmp$ret$7 + 1 | 0)));
      break;
    default:
      tmp = today.ed(new Long(1, 0));
      break;
  }
  return tmp;
}
function dayMonth($this, d, m, y, today) {
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(y) === 0) {
    tmp = next($this, toInt(d), m, today);
  } else {
    tmp = date($this, d, m.toString(), y);
  }
  return tmp;
}
function sam$kotlin_Comparator$0_1(function_0) {
  this.sh_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).a9 = function (a, b) {
  return this.sh_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).h2 = function () {
  return this.sh_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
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
  return hashCode_0(this.h2());
};
function sam$kotlin_Comparator$0_2(function_0) {
  this.th_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_2).a9 = function (a, b) {
  return this.th_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).h2 = function () {
  return this.th_1;
};
protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
  return hashCode_0(this.h2());
};
function sam$kotlin_Comparator$0_3(function_0) {
  this.uh_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_3).a9 = function (a, b) {
  return this.uh_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).h2 = function () {
  return this.uh_1;
};
protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
  return hashCode_0(this.h2());
};
function sam$kotlin_Comparator$0_4(function_0) {
  this.vh_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_4).a9 = function (a, b) {
  return this.vh_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).h2 = function () {
  return this.vh_1;
};
protoOf(sam$kotlin_Comparator$0_4).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_4).hashCode = function () {
  return hashCode_0(this.h2());
};
function Expiry$NAMES$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.length;
  var tmp$ret$1 = a.length;
  return compareValues(tmp, tmp$ret$1);
}
function Expiry$ORDINAL$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.length;
  var tmp$ret$1 = a.length;
  return compareValues(tmp, tmp$ret$1);
}
function Expiry$ORDINAL$lambda_0(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.length;
  var tmp$ret$1 = a.length;
  return compareValues(tmp, tmp$ret$1);
}
function Expiry$SPOKEN$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.length;
  var tmp$ret$1 = a.length;
  return compareValues(tmp, tmp$ret$1);
}
function Expiry$inSpeech$lambda(it) {
  return '' + Expiry_getInstance().lh_1.t1(it.y8().m(1)) + '.';
}
function Expiry$inSpeech$lambda_0(it) {
  return '' + Expiry_getInstance().lh_1.t1(it.y8().m(1)) + '.';
}
function Expiry$inSpeech$lambda_1(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.length;
  var tmp$ret$1 = a.length;
  return compareValues(tmp, tmp$ret$1);
}
function Expiry$inSpeech$lambda_2(it) {
  return it.y8().m(1) + '.' + Expiry_getInstance().lh_1.t1(it.y8().m(2)) + '.';
}
function Expiry$inSpeech$lambda_3(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.x9_1.gb_1;
  var tmp$ret$1 = b.x9_1.gb_1;
  return compareValues(tmp, tmp$ret$1);
}
function Expiry() {
  Expiry_instance = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = listOf_0(['januar j\xE4nner january janvier gennaio enero jan janv gen ene', 'februar feber february f\xE9vrier fevrier febbraio febrero feb f\xE9v fev', 'm\xE4rz maerz march mars marzo m\xE4r mrz mar', 'april avril aprile abril apr avr abr', 'mai may maggio mayo mag', 'juni juno june juin giugno junio jun giu', 'juli july juillet luglio julio jul juil lug', 'august ao\xFBt aout agosto aug ao\xFB ago', 'september septembre settembre septiembre sep sept set', 'oktober october octobre ottobre octubre okt oct ott', 'november novembre noviembre nov', 'dezember december d\xE9cembre decembre dicembre diciembre dez dec d\xE9c dic']).i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = split(item, charArrayOf([_Char___init__impl__6a9atx(32)])).i();
    while (_iterator__ex2g4s_0.j()) {
      var element = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.collections.set' call
      var value = i + 1 | 0;
      this_0.v3(element, value);
    }
  }
  tmp.yg_1 = this_0;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_1 = this.yg_1.u1();
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = Expiry$NAMES$lambda;
  var tmp$ret$7 = new sam$kotlin_Comparator$0_1(tmp_1);
  var tmp$ret$8 = sortedWith(this_1, tmp$ret$7);
  tmp_0.zg_1 = joinToString_0(tmp$ret$8, '|');
  this.ah_1 = Regex_init_$Create$_0('haltbar bis|haltbar|verbrauchen bis|zu verbrauchen|\\bmhd\\b|ablaufdatum|consommer|consommation|consumare|consumarsi|scadenza|consumir|caducidad|best before|\\bbb[ed]?\\b|use by|\\bexp\\b|expiry|expires|best by|sell by');
  this.bh_1 = Regex_init_$Create$_0('verpackt|hergestellt|abgepackt|eingefroren|produziert|prod\\b|emball\xE9|fabriqu\xE9|confezionat|prodotto il|packed|produced|manufactured|\\bmfg\\b');
  this.ch_1 = Regex_init_$Create$_0('^\\W*(?:lot\\b|l\\s?\\d)');
  this.dh_1 = '\\s?[./\\- ]\\s?';
  this.eh_1 = Regex_init_$Create$_0('(?<!\\d)(20\\d\\d)[./\\-](\\d{1,2})[./\\-](\\d{1,2})(?!\\d)');
  this.fh_1 = Regex_init_$Create$_0('(?<![\\d.,])(\\d{1,2})\\s?[./\\- ]\\s?(\\d{1,2})\\s?[./\\- ]\\s?(20\\d\\d|\\d\\d)(?![\\d,]|\\.\\d)');
  this.gh_1 = Regex_init_$Create$_0('(?<!\\d)(\\d{1,2})[.\\- ]{0,2}(' + this.zg_1 + ')\\.?[\\- ]{0,2}(20\\d\\d|\\d\\d)?(?!\\d)');
  this.hh_1 = Regex_init_$Create$_0('(?<![\\d.,/])(\\d{1,2})\\s?[./\\-]\\s?(20\\d\\d)(?!\\d)');
  this.ih_1 = Regex_init_$Create$_0('(?<![\\p{L}\\d])(' + this.zg_1 + ')\\.?[\\- ]{0,2}(20\\d\\d)(?!\\d)');
  this.jh_1 = Regex_init_$Create$_0('(?<![\\d.,])(\\d{1,2})\\s?[./]\\s?(\\d{1,2})\\.?(?![\\d,]|\\.\\d|\\s?(?:g|kg|ml|l|%|chf|fr)\\b)');
  this.kh_1 = listOf_0(['montag|m\xE4ntig|monday', 'dienstag|zischtig|ziischtig|tuesday', 'mittwoch|mittwuch|wednesday', 'donnerstag|donnschtig|donnstig|thursday', 'freitag|fritig|friday', 'samstag|samschtig|sonnabend|saturday', 'sonntag|sunntig|sunday']);
  var tmp_2 = this;
  // Inline function 'kotlin.also' call
  var this_2 = HashMap_init_$Create$();
  var small = listOf_0(['erst', 'zweit', 'dritt', 'viert', 'f\xFCnft', 'sechst', 'siebt', 'acht', 'neunt', 'zehnt', 'elft', 'zw\xF6lft', 'dreizehnt', 'vierzehnt', 'f\xFCnfzehnt', 'sechzehnt', 'siebzehnt', 'achtzehnt', 'neunzehnt']);
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_0 = 0;
  var _iterator__ex2g4s_1 = small.i();
  while (_iterator__ex2g4s_1.j()) {
    var item_0 = _iterator__ex2g4s_1.k();
    var _unary__edvuaz_0 = index_0;
    index_0 = _unary__edvuaz_0 + 1 | 0;
    // Inline function 'kotlin.collections.set' call
    var value_0 = checkIndexOverflow(_unary__edvuaz_0) + 1 | 0;
    this_2.v3(item_0, value_0);
  }
  var units = listOf_0(['', 'einund', 'zweiund', 'dreiund', 'vierund', 'f\xFCnfund', 'sechsund', 'siebenund', 'achtund', 'neunund']);
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_1 = 0;
  var _iterator__ex2g4s_2 = units.i();
  while (_iterator__ex2g4s_2.j()) {
    var item_1 = _iterator__ex2g4s_2.k();
    var _unary__edvuaz_1 = index_1;
    index_1 = _unary__edvuaz_1 + 1 | 0;
    var i_0 = checkIndexOverflow(_unary__edvuaz_1);
    var tmp2 = item_1 + 'zwanzigst';
    // Inline function 'kotlin.collections.set' call
    var value_1 = 20 + i_0 | 0;
    this_2.v3(tmp2, value_1);
    if (i_0 < 2) {
      var tmp2_0 = item_1 + 'dreissigst';
      // Inline function 'kotlin.collections.set' call
      var value_2 = 30 + i_0 | 0;
      this_2.v3(tmp2_0, value_2);
      var tmp2_1 = item_1 + 'drei\xDFigst';
      // Inline function 'kotlin.collections.set' call
      var value_3 = 30 + i_0 | 0;
      this_2.v3(tmp2_1, value_3);
    }
  }
  tmp_2.lh_1 = this_2;
  var tmp_3 = this;
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_3 = this.lh_1.u1();
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_4 = Expiry$ORDINAL$lambda;
  var tmp$ret$19 = new sam$kotlin_Comparator$0_2(tmp_4);
  var tmp$ret$20 = sortedWith(this_3, tmp$ret$19);
  var tmp_5 = joinToString_0(tmp$ret$20, '|');
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_4 = this.lh_1.u1();
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_6 = Expiry$ORDINAL$lambda_0;
  var tmp$ret$21 = new sam$kotlin_Comparator$0_2(tmp_6);
  var tmp$ret$22 = sortedWith(this_4, tmp$ret$21);
  tmp_3.mh_1 = Regex_init_$Create$_0('(?<!\\p{L})(' + tmp_5 + ')(?:e[nrs]?)(?=\\s+(?:' + this.zg_1 + '|' + joinToString_0(tmp$ret$22, '|') + ')(?:e[nrs]?)?(?!\\p{L}))');
  this.nh_1 = mapOf([to('einem', 1), to('einer', 1), to('ein', 1), to('eine', 1), to('a', 1), to('one', 1), to('zwei', 2), to('zw\xF6i', 2), to('two', 2), to('drei', 3), to('dr\xFC', 3), to('three', 3), to('vier', 4), to('four', 4), to('f\xFCnf', 5), to('five', 5), to('sechs', 6), to('six', 6), to('sieben', 7), to('seven', 7), to('acht', 8), to('zehn', 10), to('ten', 10), to('vierzehn', 14)]);
  this.oh_1 = Regex_init_$Create$_0('(?<!\\p{L})(?:mindestens haltbar|haltbar|haltbarkeitsdatum|haltbarkeit|ablaufdatum|verfallsdatum|verfalldatum|mindesthaltbarkeitsdatum|mhd|l\xE4uft|laufen|louft|loufe|abl\xE4uft|ablaufen|ablauft|geniessbar|genie\xDFbar|verbrauchen|verbraucht werden|gut bis|guet bis|h\xE4lt|halten|hebt|expires|expire|expiry date|best before|use by|good until|good till|goes off|lasts until)(?!\\p{L})');
  this.ph_1 = '(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?';
  var tmp_7 = this;
  var tmp_8 = Regex_init_$Create$_0('(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?(\\d{1,2})(?:\\.|st|nd|rd|th)?\\s*(?:of\\s+)?(' + this.zg_1 + ')(?!\\p{L})\\.?(?:,?\\s*(20\\d\\d))?');
  var tmp_9 = Regex_init_$Create$_0('(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?(?:(?<!\\p{L})(' + this.zg_1 + '))\\s+(\\d{1,2})(?:st|nd|rd|th)?(?![\\d.])(?:,?\\s*(20\\d\\d))?');
  var tmp_10 = Regex_init_$Create$_0('(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?(\\d{1,2})[./]\\s?(\\d{1,2})(?:[./]\\s?(20\\d\\d|\\d\\d))?\\.?(?!\\d)');
  var tmp_11 = Regex_init_$Create$_0('(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?(anfang|mitte|ende|early|mid|the end of|end of)\\s+(?:of\\s+)?(?:(' + this.zg_1 + ')(?!\\p{L})(?:\\s+(20\\d\\d))?|(?:des monats|monat|monet|the month|this month|month))');
  var tmp_12 = Regex_init_$Create$_0('(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?(?<!\\p{L})(' + this.zg_1 + ')\\s+(20\\d\\d)');
  var tmp_13 = Regex_init_$Create$_0('(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?(?<!\\p{L})(heute|h\xFCt|today|morgen|morn|tomorrow|\xFCbermorgen|\xFCbermorn)(?!\\p{L})');
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_5 = this.nh_1.u1();
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_14 = Expiry$SPOKEN$lambda;
  var tmp$ret$23 = new sam$kotlin_Comparator$0_3(tmp_14);
  var tmp$ret$24 = sortedWith(this_5, tmp$ret$23);
  tmp_7.qh_1 = listOf_0([tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, Regex_init_$Create$_0('(?<!\\p{L})(?:noch|schon|erst)?\\s?(?:in|for|f\xFCr)?\\s?(\\d{1,2}|' + joinToString_0(tmp$ret$24, '|') + ')\\s+(tagen|tage|tag|t\xE4g|days|day|wochen|woche|wuche|weeks|week|monaten|monate|monat|monet|months|month|jahren|jahre|jahr|years|year)(?!\\p{L})'), Regex_init_$Create$_0('(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?(?:(n\xE4chsten|n\xE4chste|n\xE4chscht|next|kommenden)\\s+)?(' + joinToString_0(this.kh_1, '|') + ')(?!\\p{L})'), Regex_init_$Create$_0('(?:(?:noch|erst|schon|only|ist|isch|is|are|sind|si)\\s+)?(?:(?:bis und mit|bis zum|bis am|bis zur|bis|bis im|am|ab dem|vor dem|zum|im|until|till|on|by|before|in the)\\s+)?(?:(?:the|den|dem|der)\\s+)?(?:n\xE4chste|n\xE4chscht|next|kommende)\\s+(woche|wuche|week)(?!\\p{L})')]);
  this.rh_1 = Regex_init_$Create$_0('(?<!\\d)[.!?;]|(?<=\\d)[.](?=\\s+(?:die|der|das|wir|ich|es|the|we|i)\\s)|[!?;]');
}
protoOf(Expiry).wh = function (sentence, today) {
  var same = new Speech(sentence, emptyList());
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp = sentence.toLowerCase();
  var tmp_0 = this.mh_1.a8(tmp, Expiry$inSpeech$lambda);
  var tmp0 = this.mh_1.a8(tmp_0, Expiry$inSpeech$lambda_0);
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_0 = this.lh_1.u1();
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = Expiry$inSpeech$lambda_1;
  var tmp$ret$2 = new sam$kotlin_Comparator$0_4(tmp_1);
  var tmp$ret$3 = sortedWith(this_0, tmp$ret$2);
  var tmp2 = Regex_init_$Create$_0('(\\d{1,2})\\.\\s+(' + joinToString_0(tmp$ret$3, '|') + ')e[nrs]?(?!\\p{L})');
  // Inline function 'kotlin.text.replace' call
  var transform = Expiry$inSpeech$lambda_2;
  var low = tmp2.a8(tmp0, transform);
  if (!this.oh_1.u7(low))
    return same;
  var hits = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = this.qh_1.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var kind = checkIndexOverflow(_unary__edvuaz);
    // Inline function 'kotlin.sequences.forEach' call
    var _iterator__ex2g4s_0 = item.x7(low).i();
    while (_iterator__ex2g4s_0.j()) {
      var element = _iterator__ex2g4s_0.k();
      var tmp$ret$5;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_2;
        if (isInterface(hits, Collection)) {
          tmp_2 = hits.s();
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp$ret$5 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_1 = hits.i();
        while (_iterator__ex2g4s_1.j()) {
          var element_0 = _iterator__ex2g4s_1.k();
          if (element_0.x9_1.gb_1 <= element.b8().hb_1 && element.b8().gb_1 <= element_0.x9_1.hb_1) {
            tmp$ret$5 = false;
            break $l$block_0;
          }
        }
        tmp$ret$5 = true;
      }
      if (tmp$ret$5) {
        var tmp0_safe_receiver = spoken(Expiry_getInstance(), kind, element.y8(), today);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.collections.plusAssign' call
          var element_1 = to(element.b8(), tmp0_safe_receiver);
          hits.g(element_1);
        }
      }
    }
  }
  var dates = ArrayList_init_$Create$();
  var text = StringBuilder_init_$Create$_0();
  var from = 0;
  var open = false;
  // Inline function 'kotlin.collections.sortedBy' call
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_3 = Expiry$inSpeech$lambda_3;
  var tmp$ret$14 = new sam$kotlin_Comparator$0_4(tmp_3);
  var _iterator__ex2g4s_2 = sortedWith(hits, tmp$ret$14).i();
  $l$loop: while (_iterator__ex2g4s_2.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_2.k();
    var range = _destruct__k2r9zo.z9();
    var date = _destruct__k2r9zo.aa();
    var tmp0_0 = from;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = sentenceStart(this, low, range.gb_1);
    var start = Math.max(tmp0_0, b);
    var end = sentenceEnd(this, low, range.hb_1 + 1 | 0);
    var near = this.oh_1.u7(substring(low, start, end));
    var tmp_4;
    if (!near) {
      var tmp_5;
      if (open) {
        var tmp_6 = Regex_init_$Create$_0('^(?:noch\\s+)?(?:bis|until|till|am|on)\\s');
        // Inline function 'kotlin.text.trim' call
        var this_1 = substring_1(low, range);
        var tmp$ret$17 = toString_1(trim_0(isCharSequence(this_1) ? this_1 : THROW_CCE()));
        tmp_5 = tmp_6.u7(tmp$ret$17);
      } else {
        tmp_5 = false;
      }
      tmp_4 = !tmp_5;
    } else {
      tmp_4 = false;
    }
    if (tmp_4)
      continue $l$loop;
    open = true;
    var about = clean(this, substring(low, start, range.gb_1));
    var after = isBlank(about) ? clean(this, substring(low, range.hb_1 + 1 | 0, end)) : '';
    // Inline function 'kotlin.text.ifBlank' call
    var tmp_7;
    if (isBlank(about)) {
      tmp_7 = after;
    } else {
      tmp_7 = about;
    }
    var tmp$ret$19 = tmp_7;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_2 = new Said(date, tmp$ret$19, Regex_init_$Create$_0('(?<!\\p{L})(alle|alles|beide|beides|both|all)(?!\\p{L})').u7(substring(low, start, range.gb_1)));
    dates.g(element_2);
    text.v6(clean(this, substring(low, from, range.gb_1))).w6(_Char___init__impl__6a9atx(32));
    var tmp_8 = range.hb_1 + 1 | 0;
    var tmp0_safe_receiver_0 = Regex_init_$Create$_0('^\\s*(?:ab|haltbar|gut|guet|geniessbar|off)(?!\\p{L})').v7(substring_0(low, range.hb_1 + 1 | 0));
    var tmp1_safe_receiver = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.q1();
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.length;
    from = tmp_8 + (tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs) | 0;
  }
  if (dates.s())
    return same;
  text.v6(clean(this, substring_0(low, from)));
  var tmp0_1 = text.toString();
  // Inline function 'kotlin.text.replace' call
  // Inline function 'kotlin.text.trim' call
  var this_2 = Regex_init_$Create$_0('\\s+').z7(tmp0_1, ' ');
  var tmp$ret$22 = toString_1(trim_0(isCharSequence(this_2) ? this_2 : THROW_CCE()));
  return new Speech(tmp$ret$22, dates);
};
protoOf(Expiry).xh = function (sentence, today, $super) {
  today = today === VOID ? Companion_instance_12.xc() : today;
  return $super === VOID ? this.wh(sentence, today) : $super.wh.call(this, sentence, today);
};
var Expiry_instance;
function Expiry_getInstance() {
  if (Expiry_instance == null)
    new Expiry();
  return Expiry_instance;
}
var FoodKind_FRESH_instance;
var FoodKind_FROZEN_instance;
var FoodKind_CANNED_instance;
var FoodKind_CURED_instance;
var FoodKind_PROCESSED_instance;
var FoodKind_STAPLE_instance;
function Companion_15() {
  Companion_instance_15 = this;
  this.yh_1 = listOf_0([to(FoodKind_STAPLE_getInstance(), Regex_init_$Create$_0('pulver')), to(FoodKind_FROZEN_getInstance(), Regex_init_$Create$_0('tiefgek\xFChlt|tiefk\xFChl|frozen|vanilleeis|vanilleglace|beerenmischung|\\bglace\\b')), to(FoodKind_CANNED_getInstance(), Regex_init_$Create$_0('\\((dose|glas|tin)\\)|dosen|in \xF6l$|aus der dose|aus dem glas|eingelegt|konserve|tinned|canned|in a jar|pelati|passata')), to(FoodKind_CURED_getInstance(), Regex_init_$Create$_0('ger\xE4uchert|graved|gebeizt|r\xE4ucher|getrocknet|ged\xF6rrt|d\xF6rr|luftgetrocknet|smoked|dried|air-dried|dry-cured')), to(FoodKind_PROCESSED_getInstance(), Regex_init_$Create$_0('paniert|mariniert|fertig|vorgekocht|vorgegart|instant|breaded|marinated|ready|nugget|st\xE4bchen|b\xE4llchen'))]);
  this.zh_1 = mapOf([to('Gem\xFCse', FoodKind_FRESH_getInstance()), to('Obst', FoodKind_FRESH_getInstance()), to('Milch, K\xE4se & Eier', FoodKind_FRESH_getInstance()), to('Fleisch frisch', FoodKind_FRESH_getInstance()), to('Gefl\xFCgel', FoodKind_FRESH_getInstance()), to('Fisch & Meeresfr\xFCchte frisch', FoodKind_FRESH_getInstance()), to('Brot & Backwaren', FoodKind_FRESH_getInstance()), to('Wurst & Aufschnitt', FoodKind_PROCESSED_getInstance()), to('Pflanzliche Alternativen', FoodKind_PROCESSED_getInstance()), to('Teige & K\xFChlregal', FoodKind_PROCESSED_getInstance()), to('Saucen, \xD6l & Essig', FoodKind_CANNED_getInstance()), to('Fisch ger\xE4uchert & Konserven', FoodKind_CANNED_getInstance()), to('H\xFClsenfr\xFCchte & Konserven', FoodKind_CANNED_getInstance()), to('Ger\xE4uchert & getrocknet', FoodKind_CURED_getInstance()), to('Fleisch & Fisch tiefgek\xFChlt und fertig', FoodKind_PROCESSED_getInstance()), to('Tiefk\xFChl & Fertiggerichte', FoodKind_PROCESSED_getInstance())]);
}
protoOf(Companion_15).ai = function (item, shelf) {
  var tmp0_elvis_lhs = this.hi(item.bi_1);
  var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? this.hi(item.ei_1) : tmp0_elvis_lhs;
  var tmp2_elvis_lhs = tmp1_elvis_lhs == null ? this.zh_1.t1(shelf.ii_1) : tmp1_elvis_lhs;
  return tmp2_elvis_lhs == null ? FoodKind_STAPLE_getInstance() : tmp2_elvis_lhs;
};
protoOf(Companion_15).hi = function (name) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.let' call
  var n = name.toLowerCase();
  var tmp0 = Companion_getInstance_15().yh_1;
  var tmp$ret$3;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (element.y9_1.u7(n)) {
        tmp$ret$3 = element;
        break $l$block;
      }
    }
    tmp$ret$3 = null;
  }
  var tmp0_safe_receiver = tmp$ret$3;
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x9_1;
};
var Companion_instance_15;
function Companion_getInstance_15() {
  FoodKind_initEntries();
  if (Companion_instance_15 == null)
    new Companion_15();
  return Companion_instance_15;
}
function values_0() {
  return [FoodKind_FRESH_getInstance(), FoodKind_FROZEN_getInstance(), FoodKind_CANNED_getInstance(), FoodKind_CURED_getInstance(), FoodKind_PROCESSED_getInstance(), FoodKind_STAPLE_getInstance()];
}
function get_entries_0() {
  if ($ENTRIES_0 == null)
    $ENTRIES_0 = enumEntries(values_0());
  return $ENTRIES_0;
}
var FoodKind_entriesInitialized;
function FoodKind_initEntries() {
  if (FoodKind_entriesInitialized)
    return Unit_instance;
  FoodKind_entriesInitialized = true;
  FoodKind_FRESH_instance = new FoodKind('FRESH', 0, 'Frisch', 'Fresh');
  FoodKind_FROZEN_instance = new FoodKind('FROZEN', 1, 'Tiefgek\xFChlt', 'Frozen');
  FoodKind_CANNED_instance = new FoodKind('CANNED', 2, 'Dose & Glas', 'Tins & jars');
  FoodKind_CURED_instance = new FoodKind('CURED', 3, 'Ger\xE4uchert & getrocknet', 'Smoked & dried');
  FoodKind_PROCESSED_instance = new FoodKind('PROCESSED', 4, 'Verarbeitet', 'Processed');
  FoodKind_STAPLE_instance = new FoodKind('STAPLE', 5, 'Trockenvorrat', 'Dry staples');
  Companion_getInstance_15();
}
var $ENTRIES_0;
function FoodKind(name, ordinal, de, en) {
  Enum.call(this, name, ordinal);
  this.ni_1 = de;
  this.oi_1 = en;
}
function FoodKind_FRESH_getInstance() {
  FoodKind_initEntries();
  return FoodKind_FRESH_instance;
}
function FoodKind_FROZEN_getInstance() {
  FoodKind_initEntries();
  return FoodKind_FROZEN_instance;
}
function FoodKind_CANNED_getInstance() {
  FoodKind_initEntries();
  return FoodKind_CANNED_instance;
}
function FoodKind_CURED_getInstance() {
  FoodKind_initEntries();
  return FoodKind_CURED_instance;
}
function FoodKind_PROCESSED_getInstance() {
  FoodKind_initEntries();
  return FoodKind_PROCESSED_instance;
}
function FoodKind_STAPLE_getInstance() {
  FoodKind_initEntries();
  return FoodKind_STAPLE_instance;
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
  this.hg_1 = key;
  this.ig_1 = de;
  this.jg_1 = ch;
  this.kg_1 = at;
  this.lg_1 = en;
}
protoOf(Entry_0).pi = function (german, region) {
  if (!german) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_0 = Lang_getInstance().qi(this.lg_1);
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
  var this_2 = this.ig_1;
  if (charSequenceLength(this_2) === 0) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_3 = this.lg_1;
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
  switch (region.y1_1) {
    case 0:
      return replace(this.jg_1, '\xDF', 'ss');
    case 2:
      return this.kg_1;
    default:
      return this.ig_1;
  }
};
function How(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Match(entry, term, score, how) {
  this.ri_1 = entry;
  this.si_1 = term;
  this.ti_1 = score;
  this.ui_1 = how;
}
protoOf(Match).vi = function (entry, term, score, how) {
  return new Match(entry, term, score, how);
};
protoOf(Match).wi = function (entry, term, score, how, $super) {
  entry = entry === VOID ? this.ri_1 : entry;
  term = term === VOID ? this.si_1 : term;
  score = score === VOID ? this.ti_1 : score;
  how = how === VOID ? this.ui_1 : how;
  return $super === VOID ? this.vi(entry, term, score, how) : $super.vi.call(this, entry, term, score, how);
};
protoOf(Match).toString = function () {
  return 'Match(entry=' + toString_1(this.ri_1) + ', term=' + this.si_1 + ', score=' + this.ti_1 + ', how=' + this.ui_1.toString() + ')';
};
protoOf(Match).hashCode = function () {
  var result = hashCode_0(this.ri_1);
  result = imul_0(result, 31) + getStringHashCode(this.si_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ti_1) | 0;
  result = imul_0(result, 31) + this.ui_1.hashCode() | 0;
  return result;
};
protoOf(Match).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Match))
    return false;
  if (!equals(this.ri_1, other.ri_1))
    return false;
  if (!(this.si_1 === other.si_1))
    return false;
  if (!equals(this.ti_1, other.ti_1))
    return false;
  if (!this.ui_1.equals(other.ui_1))
    return false;
  return true;
};
function Term(text, entry, folded, sound) {
  this.xi_1 = text;
  this.yi_1 = entry;
  this.zi_1 = folded;
  this.aj_1 = sound;
}
function Near(bySound, byShape) {
  this.bj_1 = bySound;
  this.cj_1 = byShape;
}
function _get_near__daug4j($this) {
  var tmp0 = $this.sf_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('near', 1, tmp, FoodLexicon$_get_near_$ref_mneg8s(), null);
  return tmp0.q1();
}
function Learned(exact, forms, terms) {
  this.dj_1 = exact;
  this.ej_1 = forms;
  this.fj_1 = terms;
}
function _get_misheard__v88238($this) {
  var tmp0 = $this.vf_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('misheard', 1, tmp, FoodLexicon$_get_misheard_$ref_27mxyz(), null);
  return tmp0.q1();
}
function fold($this, s) {
  var b = StringBuilder_init_$Create$(s.length);
  var inductionVariable = 0;
  var last = s.length;
  while (inductionVariable < last) {
    var c = charCodeAt(s, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    if (c === _Char___init__impl__6a9atx(228) || c === _Char___init__impl__6a9atx(224) || (c === _Char___init__impl__6a9atx(226) || c === _Char___init__impl__6a9atx(225)))
      b.w6(_Char___init__impl__6a9atx(97));
    else if (c === _Char___init__impl__6a9atx(246) || (c === _Char___init__impl__6a9atx(244) || c === _Char___init__impl__6a9atx(243)))
      b.w6(_Char___init__impl__6a9atx(111));
    else if (c === _Char___init__impl__6a9atx(252) || c === _Char___init__impl__6a9atx(249) || (c === _Char___init__impl__6a9atx(251) || c === _Char___init__impl__6a9atx(250)))
      b.w6(_Char___init__impl__6a9atx(117));
    else if (c === _Char___init__impl__6a9atx(233) || c === _Char___init__impl__6a9atx(232) || (c === _Char___init__impl__6a9atx(234) || c === _Char___init__impl__6a9atx(235)))
      b.w6(_Char___init__impl__6a9atx(101));
    else if (c === _Char___init__impl__6a9atx(238) || c === _Char___init__impl__6a9atx(239) || (c === _Char___init__impl__6a9atx(237) || c === _Char___init__impl__6a9atx(236)))
      b.w6(_Char___init__impl__6a9atx(105));
    else if (c === _Char___init__impl__6a9atx(231))
      b.w6(_Char___init__impl__6a9atx(99));
    else if (c === _Char___init__impl__6a9atx(241))
      b.w6(_Char___init__impl__6a9atx(110));
    else if (c !== _Char___init__impl__6a9atx(32) && (c !== _Char___init__impl__6a9atx(45) && c !== _Char___init__impl__6a9atx(39)))
      b.w6(c);
  }
  return b.toString();
}
function plain($this, s) {
  var tmp0 = replace(fold($this, s), 'cch', 'k');
  // Inline function 'kotlin.text.replace' call
  var tmp$ret$0 = $this.yf_1.z7(tmp0, 'zuk');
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
      destination.w6(item);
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
  var tmp0 = $this.cg_1;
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
function sam$kotlin_Comparator$0_5(function_0) {
  this.gj_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_5).a9 = function (a, b) {
  return this.gj_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).h2 = function () {
  return this.gj_1;
};
protoOf(sam$kotlin_Comparator$0_5).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_5).hashCode = function () {
  return hashCode_0(this.h2());
};
function FoodLexicon$near$delegate$lambda() {
  var bySound = HashMap_init_$Create$();
  var byShape = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = FoodLexicon_getInstance().pf_1.w1().i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.component1' call
    var w = _destruct__k2r9zo.p1();
    // Inline function 'kotlin.collections.component2' call
    var e = _destruct__k2r9zo.q1();
    if (w.length >= 5) {
      var t = new Term(w, e, plain(FoodLexicon_getInstance(), w), FoodLexicon_getInstance().hj(w));
      if (t.aj_1.length >= 3) {
        // Inline function 'kotlin.collections.getOrPut' call
        var key = t.aj_1;
        var value = bySound.t1(key);
        var tmp;
        if (value == null) {
          var answer = ArrayList_init_$Create$_0(1);
          bySound.v3(key, answer);
          tmp = answer;
        } else {
          tmp = value;
        }
        // Inline function 'kotlin.collections.plusAssign' call
        tmp.g(t);
      }
      var _iterator__ex2g4s_0 = shapes(FoodLexicon_getInstance(), t.zi_1).i();
      while (_iterator__ex2g4s_0.j()) {
        var s = _iterator__ex2g4s_0.k();
        // Inline function 'kotlin.collections.getOrPut' call
        var value_0 = byShape.t1(s);
        var tmp_0;
        if (value_0 == null) {
          var answer_0 = ArrayList_init_$Create$_0(1);
          byShape.v3(s, answer_0);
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
function FoodLexicon$misheard$delegate$lambda() {
  var out = HashMap_init_$Create$();
  // Inline function 'kotlin.let' call
  var _iterator__ex2g4s = lines(resource('misheard')).i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var l = _iterator__ex2g4s.k();
    // Inline function 'kotlin.takeIf' call
    var this_0 = split(l, charArrayOf([_Char___init__impl__6a9atx(124)]));
    var tmp;
    if (this_0.l() === 3) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      continue $l$loop;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var _destruct__k2r9zo = tmp_0;
    // Inline function 'kotlin.collections.component1' call
    var food = _destruct__k2r9zo.m(0);
    // Inline function 'kotlin.collections.component2' call
    var sure = _destruct__k2r9zo.m(1);
    // Inline function 'kotlin.collections.component3' call
    var words = _destruct__k2r9zo.m(2);
    var _iterator__ex2g4s_0 = split(words, charArrayOf([_Char___init__impl__6a9atx(59)])).i();
    while (_iterator__ex2g4s_0.j()) {
      var w = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.collections.set' call
      var value = to(food, sure === '+');
      out.v3(w, value);
    }
  }
  return out;
}
function FoodLexicon$_get_misheard_$ref_27mxyz() {
  return function (p0) {
    return _get_misheard__v88238(p0);
  };
}
function FoodLexicon$similar$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.ti_1;
  var tmp$ret$1 = a.ti_1;
  return compareValues(tmp, tmp$ret$1);
}
function FoodLexicon$tokens$lambda(it) {
  return it.q1();
}
function FoodLexicon$stem$lambda(w) {
  var f = fold(FoodLexicon_getInstance(), w);
  var _iterator__ex2g4s = FoodLexicon_getInstance().zf_1.i();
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
  this.pf_1 = HashMap_init_$Create$();
  this.qf_1 = HashMap_init_$Create$();
  this.rf_1 = HashMap_init_$Create$();
  var tmp = this;
  tmp.sf_1 = lazy(FoodLexicon$near$delegate$lambda);
  this.uf_1 = new Learned(emptyMap(), emptyMap(), emptyList());
  var tmp_0 = this;
  tmp_0.vf_1 = lazy(FoodLexicon$misheard$delegate$lambda);
  this.wf_1 = Regex_init_$Create$_0("[\\p{L}\\d][\\p{L}\\d'&-]*");
  this.xf_1 = Regex_init_$Create$_0('\\s+');
  this.yf_1 = Regex_init_$Create$_0('zuch(?=in|et)');
  this.zf_1 = listOf_0(['ern', 'en', 'er', 'es', 'e', 'n', 's']);
  this.ag_1 = setOf_0(['bio', 'frisch', 'voll', 'vollkorn', 'mager', 'halbfett', 'tief', 'bauern', 'alp', 'berg', 'land', 'dosen', 'b\xFCchsen', 'glas', 'natur', 'mini', 'baby', 'cherry', 'wein', 'sommer', 'winter', 'koch', 'back', 'tisch', 'tafel', 'reib', 'streich', 'schmelz', 'gew\xFCrz', 'kr\xE4uter', 'premium', 'budget', 'fertig', 'instant', 'haus', 'speise', 'roh', 'schnitt', 'suppen', 'salat', 'grill', 'brat', 'wald', 'wild', 'garten', 'lager', 'fr\xFCh', 'rot', 'weiss', 'gelb', 'gr\xFCn', 'schwarz', 'kinder', 'riesen', 'party', 'familien']);
  this.bg_1 = setOf_0(['kreis', 'preis', 'umkreis', 'hilfe', 'zeit', 'maschine', 'topf', 'pfanne', 'messer', 'glas', 'dose', 'packung', 'salat', 'suppe', 'kuchen', 'auflauf', 'eintopf', 'torte', 'pfefferm\xFChle', 'm\xFChle', 'sch\xE4ler', 'presse', 'schale', 'schrank', 'beutel', 'wasser', 'beweis', 'hinweis', 'verweis', 'ausweis', 'leiter', 'feuer', 'steuer', 'teuer', 'mauer', 'bauer', 'dauer']);
  var tmp_1 = this;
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
  tmp_1.cg_1 = destination;
  var tmp_2 = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = this.cg_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = tmp0_0.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    if (!contains_3(element_0, ': ')) {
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
  tmp_2.dg_1 = toHashSet(destination_1);
  this.eg_1 = words(this, 'de: ');
  this.fg_1 = words(this, 'en: ');
  var list_0 = ArrayList_init_$Create$();
  var byName = HashMap_init_$Create$();
  var _iterator__ex2g4s_2 = Pantry_getInstance().mj().i();
  while (_iterator__ex2g4s_2.j()) {
    var i = _iterator__ex2g4s_2.k();
    var tmp0_elvis_lhs = i.fi_1;
    // Inline function 'kotlin.takeIf' call
    var this_0 = tmp0_elvis_lhs == null ? RecipeBook_getInstance().uj(i.bi_1) : tmp0_elvis_lhs;
    var tmp_3;
    if (!(this_0 === '-')) {
      tmp_3 = this_0;
    } else {
      tmp_3 = null;
    }
    var key = tmp_3;
    // Inline function 'kotlin.collections.getOrPut' call
    var key_0 = this.vj(i.bi_1);
    var value = byName.t1(key_0);
    var tmp_4;
    if (value == null) {
      // Inline function 'kotlin.also' call
      var this_1 = new Entry_0(key, i.bi_1, i.ci_1, i.di_1, i.ei_1);
      // Inline function 'kotlin.collections.plusAssign' call
      list_0.g(this_1);
      var answer = this_1;
      byName.v3(key_0, answer);
      tmp_4 = answer;
    } else {
      tmp_4 = value;
    }
    var e = tmp_4;
    var _iterator__ex2g4s_3 = listOf_0([i.bi_1, i.ci_1, i.di_1, i.ei_1]).i();
    while (_iterator__ex2g4s_3.j()) {
      var n = _iterator__ex2g4s_3.k();
      putIfAbsent(this.pf_1, this.vj(n), e);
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
    var key_1 = f.m(0);
    // Inline function 'kotlin.collections.component2' call
    var de = f.m(1);
    // Inline function 'kotlin.collections.component3' call
    var ch = f.m(2);
    // Inline function 'kotlin.collections.component4' call
    var en = f.m(3);
    var tmp_5;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(de) === 0) {
      tmp_5 = null;
    } else {
      tmp_5 = byName.t1(this.vj(de));
    }
    var tmp0_elvis_lhs_0 = tmp_5;
    var tmp_6;
    if (tmp0_elvis_lhs_0 == null) {
      // Inline function 'kotlin.takeIf' call
      var this_2 = this.pf_1.t1(this.vj(en));
      var tmp_7;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(de) === 0) {
        tmp_7 = this_2;
      } else {
        tmp_7 = null;
      }
      tmp_6 = tmp_7;
    } else {
      tmp_6 = tmp0_elvis_lhs_0;
    }
    var known = tmp_6;
    var tmp_8;
    if (known == null) {
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_9;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(ch) === 0) {
        tmp_9 = de;
      } else {
        tmp_9 = ch;
      }
      var tmp$ret$26 = tmp_9;
      // Inline function 'kotlin.also' call
      var this_3 = new Entry_0(key_1, de, tmp$ret$26, de, en);
      // Inline function 'kotlin.collections.plusAssign' call
      list_0.g(this_3);
      var tmp_10 = FoodLexicon_getInstance();
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_11;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(de) === 0) {
        tmp_11 = en;
      } else {
        tmp_11 = de;
      }
      var tmp$ret$30 = tmp_11;
      // Inline function 'kotlin.collections.set' call
      var key_2 = tmp_10.vj(tmp$ret$30);
      byName.v3(key_2, this_3);
      tmp_8 = this_3;
    } else {
      tmp_8 = known;
    }
    var e_0 = tmp_8;
    var _iterator__ex2g4s_5 = plus(plus(listOf_0([de, ch, en]), split(f.m(4), charArrayOf([_Char___init__impl__6a9atx(44)]))), split(f.m(5), charArrayOf([_Char___init__impl__6a9atx(44)]))).i();
    while (_iterator__ex2g4s_5.j()) {
      var w = _iterator__ex2g4s_5.k();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(w)) {
        putIfAbsent(this.pf_1, this.vj(w), e_0);
      }
    }
    var _iterator__ex2g4s_6 = split(f.m(6), charArrayOf([_Char___init__impl__6a9atx(44)])).i();
    while (_iterator__ex2g4s_6.j()) {
      var w_0 = _iterator__ex2g4s_6.k();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(w_0)) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_2 = to(this.vj(w_0), e_0);
        romance.g(element_2);
      }
    }
  }
  // Inline function 'kotlin.let' call
  var _iterator__ex2g4s_7 = lines(resource('lang/words')).i();
  while (_iterator__ex2g4s_7.j()) {
    var line_0 = _iterator__ex2g4s_7.k();
    if (startsWith(line_0, 'en|')) {
      // Inline function 'kotlin.let' call
      var destruct = split(line_0, charArrayOf([_Char___init__impl__6a9atx(124)]));
      // Inline function 'kotlin.collections.component2' call
      var en_0 = destruct.m(1);
      // Inline function 'kotlin.collections.component3' call
      var words_0 = destruct.m(2);
      var tmp0_safe_receiver = FoodLexicon_getInstance().pf_1.t1(FoodLexicon_getInstance().vj(en_0));
      var tmp_12;
      if (tmp0_safe_receiver == null) {
        tmp_12 = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s_8 = split(words_0, charArrayOf([_Char___init__impl__6a9atx(44)])).i();
        while (_iterator__ex2g4s_8.j()) {
          var element_3 = _iterator__ex2g4s_8.k();
          putIfAbsent(FoodLexicon_getInstance().pf_1, FoodLexicon_getInstance().vj(element_3), tmp0_safe_receiver);
        }
        tmp_12 = Unit_instance;
      }
    }
  }
  var _iterator__ex2g4s_9 = romance.i();
  while (_iterator__ex2g4s_9.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_9.k();
    var w_1 = _destruct__k2r9zo.z9();
    var e_1 = _destruct__k2r9zo.aa();
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_4 = this.pf_1;
    if (!(isInterface(this_4, KtMap) ? this_4 : THROW_CCE()).r1(w_1)) {
      putIfAbsent(this.qf_1, w_1, e_1);
    }
  }
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_10 = this.pf_1.w1().i();
  while (_iterator__ex2g4s_10.j()) {
    var _destruct__k2r9zo_0 = _iterator__ex2g4s_10.k();
    // Inline function 'kotlin.collections.component1' call
    var w_2 = _destruct__k2r9zo_0.p1();
    // Inline function 'kotlin.collections.component2' call
    var e_2 = _destruct__k2r9zo_0.q1();
    var tmp1_safe_receiver = stem(this, w_2);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      putIfAbsent(this.rf_1, tmp1_safe_receiver, e_2);
    }
  }
  this.tf_1 = list_0;
}
protoOf(FoodLexicon).wj = function (name) {
  // Inline function 'kotlin.let' call
  var it = this.vj(Lang_getInstance().of(name));
  var tmp0_elvis_lhs = FoodLexicon_getInstance().pf_1.t1(it);
  var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? FoodLexicon_getInstance().uf_1.dj_1.t1(it) : tmp0_elvis_lhs;
  return tmp1_elvis_lhs == null ? FoodLexicon_getInstance().qf_1.t1(it) : tmp1_elvis_lhs;
};
protoOf(FoodLexicon).xj = function (name) {
  // Inline function 'kotlin.let' call
  var it = this.vj(name);
  var tmp;
  // Inline function 'kotlin.collections.contains' call
  // Inline function 'kotlin.collections.containsKey' call
  var this_0 = FoodLexicon_getInstance().pf_1;
  if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).r1(it)) {
    tmp = true;
  } else {
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_1 = FoodLexicon_getInstance().uf_1.dj_1;
    tmp = (isInterface(this_1, KtMap) ? this_1 : THROW_CCE()).r1(it);
  }
  return tmp;
};
protoOf(FoodLexicon).yj = function (en) {
  var tmp0_safe_receiver = this.pf_1.t1(this.vj(en));
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ig_1;
  var tmp;
  if (tmp1_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.text.ifEmpty' call
    var tmp_0;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(tmp1_safe_receiver) === 0) {
      tmp_0 = null;
    } else {
      tmp_0 = tmp1_safe_receiver;
    }
    tmp = tmp_0;
  }
  var tmp2_elvis_lhs = tmp;
  var tmp_1;
  if (tmp2_elvis_lhs == null) {
    var tmp0 = IngredientList_getInstance().lk();
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (equals_0(element.pk_1, en, true)) {
          tmp$ret$4 = element;
          break $l$block;
        }
      }
      tmp$ret$4 = null;
    }
    var tmp3_safe_receiver = tmp$ret$4;
    tmp_1 = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.ok_1;
  } else {
    tmp_1 = tmp2_elvis_lhs;
  }
  return tmp_1;
};
protoOf(FoodLexicon).xk = function (name) {
  // Inline function 'kotlin.let' call
  var n = this.vj(name);
  var tmp0_safe_receiver = FoodLexicon_getInstance().pf_1.t1(n);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (FoodLexicon_getInstance().vj(tmp0_safe_receiver.lg_1) === n && !(n === FoodLexicon_getInstance().vj(tmp0_safe_receiver.ig_1)) && !(n === FoodLexicon_getInstance().vj(tmp0_safe_receiver.jg_1))) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_safe_receiver = tmp;
  var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ig_1;
  var tmp_1;
  if (tmp2_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.text.ifEmpty' call
    var tmp_2;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(tmp2_safe_receiver) === 0) {
      tmp_2 = null;
    } else {
      tmp_2 = tmp2_safe_receiver;
    }
    tmp_1 = tmp_2;
  }
  return tmp_1;
};
protoOf(FoodLexicon).gg = function (name) {
  return this.pf_1.t1(this.vj(name));
};
protoOf(FoodLexicon).yk = function () {
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.qf_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(this_0.l());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = this_0.w1().i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.component1' call
    var w = item.p1();
    // Inline function 'kotlin.collections.component2' call
    var e = item.q1();
    var tmp$ret$3 = to(w, e.lg_1);
    destination.g(tmp$ret$3);
  }
  return destination;
};
protoOf(FoodLexicon).zk = function (name, german) {
  var n = this.vj(name);
  if (n.length < 2)
    return null;
  if (german === true && this.eg_1.n(n) || (german === false && this.fg_1.n(n)))
    return null;
  var tmp0_elvis_lhs = this.pf_1.t1(n);
  var tmp1_safe_receiver = tmp0_elvis_lhs == null ? this.uf_1.dj_1.t1(n) : tmp0_elvis_lhs;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return new Match(tmp1_safe_receiver, n, 1.0, How_EXACT_getInstance());
  }
  if (this.dg_1.n(n))
    return null;
  var tmp2_safe_receiver = stem(this, n);
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var tmp0_elvis_lhs_0 = FoodLexicon_getInstance().rf_1.t1(tmp2_safe_receiver);
    var tmp1_safe_receiver_0 = tmp0_elvis_lhs_0 == null ? FoodLexicon_getInstance().uf_1.ej_1.t1(tmp2_safe_receiver) : tmp0_elvis_lhs_0;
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
protoOf(FoodLexicon).al = function (name, german, $super) {
  german = german === VOID ? null : german;
  return $super === VOID ? this.zk(name, german) : $super.zk.call(this, name, german);
};
protoOf(FoodLexicon).bl = function (word) {
  var n = this.vj(word);
  if (n.length < 7 || contains_2(n, _Char___init__impl__6a9atx(32)) || this.dg_1.n(n))
    return null;
  var inductionVariable = 3;
  var last = n.length - 4 | 0;
  if (inductionVariable <= last)
    $l$loop: do {
      var cut = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tail = substring_0(n, cut);
      if (this.bg_1.n(tail))
        return null;
      var tmp0_elvis_lhs = this.pf_1.t1(tail);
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
          tmp_2 = FoodLexicon_getInstance().rf_1.t1(tmp2_safe_receiver);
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
      var tmp0 = this.ag_1;
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_7;
        if (isInterface(tmp0, Collection)) {
          tmp_7 = tmp0.s();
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
        tmp_6 = !(this.al(head) == null);
      }
      if (tmp_6) {
        tmp_5 = true;
      } else {
        tmp_5 = !(this.al(removeSuffix(head, 'n')) == null);
      }
      if (tmp_5) {
        tmp_4 = true;
      } else {
        tmp_4 = !(this.al(removeSuffix(head, 's')) == null);
      }
      var known = tmp_4;
      return known ? new Match(e, n, 0.9, How_COMPOUND_getInstance()) : tail.length >= 6 ? new Match(e, n, 0.8, How_COMPOUND_getInstance()) : null;
    }
     while (!(cut === last));
  return null;
};
protoOf(FoodLexicon).cl = function (words) {
  var tmp0_elvis_lhs = _get_misheard__v88238(this).t1(this.vj(words));
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var _destruct__k2r9zo = tmp;
  var food = _destruct__k2r9zo.z9();
  var sure = _destruct__k2r9zo.aa();
  var tmp1_elvis_lhs = this.wj(food);
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  return new Match(tmp_0, this.vj(words), sure ? 0.88 : 0.78, How_SOUND_getInstance());
};
protoOf(FoodLexicon).dl = function (word, max, loose) {
  var n = this.vj(word);
  if (n.length < 5 || this.dg_1.n(n))
    return emptyList();
  var f = plain(this, n);
  var snd = this.hj(n);
  var pool = LinkedHashSet_init_$Create$();
  var tmp0_safe_receiver = _get_near__daug4j(this).bj_1.t1(snd);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    pool.r(tmp0_safe_receiver);
  }
  var _iterator__ex2g4s = shapes(this, f).i();
  while (_iterator__ex2g4s.j()) {
    var s = _iterator__ex2g4s.k();
    var tmp1_safe_receiver = _get_near__daug4j(this).cj_1.t1(s);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      pool.r(tmp1_safe_receiver);
    }
  }
  // Inline function 'kotlin.collections.plusAssign' call
  var elements = this.uf_1.fj_1;
  addAll(pool, elements);
  var best = HashMap_init_$Create$();
  var _iterator__ex2g4s_0 = pool.i();
  $l$loop_0: while (_iterator__ex2g4s_0.j()) {
    var t = _iterator__ex2g4s_0.k();
    if (abs_0(t.zi_1.length - f.length | 0) > 2)
      continue $l$loop_0;
    var d = this.el(f, t.zi_1);
    var tmp0 = f.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = t.zi_1.length;
    var len = Math.min(tmp0, b);
    var same = t.aj_1 === snd && snd.length >= 3;
    var allowed = (len >= 9 ? 2 : len >= 6 ? 1 : 0) + (same && len >= 5 ? 1 : 0) | 0;
    var tmp;
    if (loose) {
      tmp = allowed + 1 | 0;
    } else {
      // Inline function 'kotlin.comparisons.minOf' call
      tmp = Math.min(allowed, 2);
    }
    if (d > tmp)
      continue $l$loop_0;
    var tmp_0 = d * 1.1;
    var tmp0_0 = f.length;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_0 = t.zi_1.length;
    var s_0 = 1.0 - tmp_0 / Math.max(tmp0_0, b_0);
    if (same)
      s_0 = s_0 + 0.08;
    if (!(charCodeAt(f, 0) === charCodeAt(t.zi_1, 0))) {
      var tmp_1 = s_0;
      var tmp_2;
      var tmp_3 = firstOrNull_0(this.hj(n));
      var tmp_4 = tmp_3 == null ? null : new Char(tmp_3);
      var tmp_5 = firstOrNull_0(t.aj_1);
      if (equals(tmp_4, tmp_5 == null ? null : new Char(tmp_5))) {
        tmp_2 = 0.04;
      } else {
        tmp_2 = 0.12;
      }
      s_0 = tmp_1 - tmp_2;
    }
    s_0 = coerceAtMost(s_0, 0.93);
    var old = best.t1(t.yi_1);
    if (old == null || old.ti_1 < s_0) {
      var tmp2 = t.yi_1;
      // Inline function 'kotlin.collections.set' call
      var value = new Match(t.yi_1, t.xi_1, s_0, How_SOUND_getInstance());
      best.v3(tmp2, value);
    }
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_0 = best.v1();
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_6 = FoodLexicon$similar$lambda;
  var tmp$ret$9 = new sam$kotlin_Comparator$0_5(tmp_6);
  var tmp$ret$10 = sortedWith(this_0, tmp$ret$9);
  return take(tmp$ret$10, max);
};
protoOf(FoodLexicon).fl = function (word, max, loose, $super) {
  max = max === VOID ? 3 : max;
  loose = loose === VOID ? false : loose;
  return $super === VOID ? this.dl(word, max, loose) : $super.dl.call(this, word, max, loose);
};
protoOf(FoodLexicon).gl = function (block) {
  var words = this.hl(block);
  // Inline function 'kotlin.comparisons.minOf' call
  var b = words.l();
  var inductionVariable = Math.min(4, b);
  if (1 <= inductionVariable)
    do {
      var n = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      var hit = null;
      var inductionVariable_0 = 0;
      var last = words.l() - n | 0;
      if (inductionVariable_0 <= last)
        $l$loop_0: do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var w = joinToString_0(words.n1(i, i + n | 0), ' ');
          if (w.length < 4 || this.dg_1.n(w))
            continue $l$loop_0;
          var tmp0_elvis_lhs = this.al(w);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            var tmp1_safe_receiver = this.qf_1.t1(w);
            var tmp_0;
            if (tmp1_safe_receiver == null) {
              tmp_0 = null;
            } else {
              // Inline function 'kotlin.let' call
              tmp_0 = new Match(tmp1_safe_receiver, w, 0.97, How_EXACT_getInstance());
            }
            tmp = tmp_0;
          } else {
            tmp = tmp0_elvis_lhs;
          }
          var tmp2_elvis_lhs = tmp;
          var tmp3_elvis_lhs = tmp2_elvis_lhs == null ? n === 1 ? this.bl(w) : null : tmp2_elvis_lhs;
          var tmp_1;
          if (tmp3_elvis_lhs == null) {
            continue $l$loop_0;
          } else {
            tmp_1 = tmp3_elvis_lhs;
          }
          var m = tmp_1;
          if (hit == null || m.si_1.length > hit.si_1.length)
            hit = m;
        }
         while (!(i === last));
      if (!(hit == null))
        return hit;
    }
     while (1 <= inductionVariable);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = words.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.length >= 7) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination_0 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    var tmp0_safe_receiver = firstOrNull(FoodLexicon_getInstance().fl(element_0, 1));
    var tmp_2;
    if (tmp0_safe_receiver == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_3;
      if (tmp0_safe_receiver.ti_1 >= 0.88) {
        tmp_3 = tmp0_safe_receiver;
      } else {
        tmp_3 = null;
      }
      tmp_2 = tmp_3;
    }
    var tmp0_safe_receiver_0 = tmp_2;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination_0.g(tmp0_safe_receiver_0);
    }
  }
  var tmp$ret$15;
  $l$block_0: {
    // Inline function 'kotlin.collections.maxByOrNull' call
    var iterator = destination_0.i();
    if (!iterator.j()) {
      tmp$ret$15 = null;
      break $l$block_0;
    }
    var maxElem = iterator.k();
    if (!iterator.j()) {
      tmp$ret$15 = maxElem;
      break $l$block_0;
    }
    var maxValue = maxElem.ti_1;
    do {
      var e = iterator.k();
      var v = e.ti_1;
      if (compareTo(maxValue, v) < 0) {
        maxElem = e;
        maxValue = v;
      }
    }
     while (iterator.j());
    tmp$ret$15 = maxElem;
  }
  return tmp$ret$15;
};
protoOf(FoodLexicon).hl = function (text) {
  var tmp = this.wf_1.x7(this.vj(text));
  return toList_1(map(tmp, FoodLexicon$tokens$lambda));
};
protoOf(FoodLexicon).vj = function (s) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = s.toLowerCase();
  var tmp0 = replace_0(replace(tmp$ret$1, '\xDF', 'ss'), _Char___init__impl__6a9atx(8217), _Char___init__impl__6a9atx(39));
  // Inline function 'kotlin.text.replace' call
  // Inline function 'kotlin.text.trim' call
  var this_0 = this.xf_1.z7(tmp0, ' ');
  return toString_1(trim_0(isCharSequence(this_0) ? this_0 : THROW_CCE()));
};
protoOf(FoodLexicon).il = function (word, german) {
  // Inline function 'kotlin.let' call
  var it = this.vj(word);
  return FoodLexicon_getInstance().dg_1.n(it) || (german ? FoodLexicon_getInstance().eg_1 : FoodLexicon_getInstance().fg_1).n(it);
};
protoOf(FoodLexicon).el = function (a, b) {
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
protoOf(FoodLexicon).hj = function (word) {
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
        destination.w6(element);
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
      var next = getOrNull_1(s, i + 1 | 0);
      var prev = getOrNull_1(s, i - 1 | 0);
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
            tmp_10 = contains_2('ahkloqrux', next);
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
              tmp_15 = contains_2('ahkoqux', next);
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
          out.w6(k);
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
      destination_0.w6(item);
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
var Kind_USED_instance;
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
  Kind_USED_instance = new Kind('USED', 5);
  Kind_TALK_instance = new Kind('TALK', 6);
  Kind_CORRECTION_instance = new Kind('CORRECTION', 7);
  Kind_POINTING_instance = new Kind('POINTING', 8);
  Kind_BREAK_instance = new Kind('BREAK', 9);
  Kind_LINK_instance = new Kind('LINK', 10);
  Kind_CHATTER_instance = new Kind('CHATTER', 11);
}
var State_HAVE_instance;
var State_GONE_instance;
var State_BUY_instance;
var State_USED_instance;
var State_TALK_instance;
var State_entriesInitialized;
function State_initEntries() {
  if (State_entriesInitialized)
    return Unit_instance;
  State_entriesInitialized = true;
  State_HAVE_instance = new State_0('HAVE', 0);
  State_GONE_instance = new State_0('GONE', 1);
  State_BUY_instance = new State_0('BUY', 2);
  State_USED_instance = new State_0('USED', 3);
  State_TALK_instance = new State_0('TALK', 4);
}
function Kind(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Mark(kind, text, amount) {
  amount = amount === VOID ? '' : amount;
  this.jl_1 = kind;
  this.kl_1 = text;
  this.ll_1 = amount;
}
protoOf(Mark).toString = function () {
  return 'Mark(kind=' + this.jl_1.toString() + ', text=' + this.kl_1 + ', amount=' + this.ll_1 + ')';
};
protoOf(Mark).hashCode = function () {
  var result = this.jl_1.hashCode();
  result = imul_0(result, 31) + getStringHashCode(this.kl_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ll_1) | 0;
  return result;
};
protoOf(Mark).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Mark))
    return false;
  if (!this.jl_1.equals(other.jl_1))
    return false;
  if (!(this.kl_1 === other.kl_1))
    return false;
  if (!(this.ll_1 === other.ll_1))
    return false;
  return true;
};
function State_0(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Heard(item, score, state) {
  this.ml_1 = item;
  this.nl_1 = score;
  this.ol_1 = state;
}
protoOf(Heard).pl = function () {
  return this.ol_1.equals(State_HAVE_getInstance());
};
protoOf(Heard).ql = function (item, score, state) {
  return new Heard(item, score, state);
};
protoOf(Heard).rl = function (item, score, state, $super) {
  item = item === VOID ? this.ml_1 : item;
  score = score === VOID ? this.nl_1 : score;
  state = state === VOID ? this.ol_1 : state;
  return $super === VOID ? this.ql(item, score, state) : $super.ql.call(this, item, score, state);
};
protoOf(Heard).toString = function () {
  return 'Heard(item=' + this.ml_1.toString() + ', score=' + this.nl_1 + ', state=' + this.ol_1.toString() + ')';
};
protoOf(Heard).hashCode = function () {
  var result = this.ml_1.hashCode();
  result = imul_0(result, 31) + getNumberHashCode(this.nl_1) | 0;
  result = imul_0(result, 31) + this.ol_1.hashCode() | 0;
  return result;
};
protoOf(Heard).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Heard))
    return false;
  if (!this.ml_1.equals(other.ml_1))
    return false;
  if (!equals(this.nl_1, other.nl_1))
    return false;
  if (!this.ol_1.equals(other.ol_1))
    return false;
  return true;
};
function Reading(have, gone, buy, buyAmounts, used) {
  have = have === VOID ? emptyList() : have;
  gone = gone === VOID ? emptyList() : gone;
  buy = buy === VOID ? emptyList() : buy;
  buyAmounts = buyAmounts === VOID ? emptyMap() : buyAmounts;
  used = used === VOID ? emptyList() : used;
  this.sl_1 = have;
  this.tl_1 = gone;
  this.ul_1 = buy;
  this.vl_1 = buyAmounts;
  this.wl_1 = used;
}
protoOf(Reading).toString = function () {
  return 'Reading(have=' + toString_1(this.sl_1) + ', gone=' + toString_1(this.tl_1) + ', buy=' + toString_1(this.ul_1) + ', buyAmounts=' + toString_1(this.vl_1) + ', used=' + toString_1(this.wl_1) + ')';
};
protoOf(Reading).hashCode = function () {
  var result = hashCode_0(this.sl_1);
  result = imul_0(result, 31) + hashCode_0(this.tl_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.ul_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.vl_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.wl_1) | 0;
  return result;
};
protoOf(Reading).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Reading))
    return false;
  if (!equals(this.sl_1, other.sl_1))
    return false;
  if (!equals(this.tl_1, other.tl_1))
    return false;
  if (!equals(this.ul_1, other.ul_1))
    return false;
  if (!equals(this.vl_1, other.vl_1))
    return false;
  if (!equals(this.wl_1, other.wl_1))
    return false;
  return true;
};
function reallyGone($this, t, i) {
  var next = getOrNull_0(t, i + 1 | 0);
  var ends = next == null || contains_3('.,;:!?', next) || $this.ln_1.n(next) || $this.kn_1.n(next);
  var tmp;
  switch (t.m(i)) {
    case 'alle':
    case 'weg':
    case 'leer':
    case 'l\xE4\xE4r':
    case 'l\xE4r':
    case 'empty':
      var tmp_0;
      if (ends && !contains_1(setOf_0(['fast', 'bald', 'halb', 'nicht', 'almost', 'nearly', 'not']), getOrNull_0(t, i - 1 | 0))) {
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = i - 3 | 0;
        var tmp$ret$0 = Math.max(0, b);
        var tmp0 = t.n1(tmp$ret$0, i);
        var tmp$ret$1;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_1;
          if (isInterface(tmp0, Collection)) {
            tmp_1 = tmp0.s();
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
            if (FoodListener_getInstance().yl_1.n(element)) {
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
  var article = $this.um_1.n(t.m(i));
  if (article) {
    j = j + 1 | 0;
  }
  var half = getOrNull_0(t, j);
  if (!(half == null) && $this.vm_1.n(half)) {
    n = 0.5;
    j = j + 1 | 0;
    if (contains_1($this.um_1, getOrNull_0(t, j))) {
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
  if (getOrNull_0(t, j) === 'dutzend' || getOrNull_0(t, j) === 'dozen')
    return to(fmt($this, v * 12, german), (j + 1 | 0) - i | 0);
  if (getOrNull_0(t, j) === 'einhalb') {
    v = v + 0.5;
    j = j + 1 | 0;
  }
  while (contains_1($this.zm_1, getOrNull_0(t, j)) && !($this.xm_1.t1(getOrNull_0(t, j + 1 | 0)) == null)) {
    j = j + 1 | 0;
  }
  var unit = $this.xm_1.t1(getOrNull_0(t, j));
  if (!(unit == null)) {
    var tmp_0 = fmt($this, v, german);
    var tmp_1;
    if (german) {
      var tmp2_elvis_lhs = $this.ym_1.t1(unit);
      tmp_1 = tmp2_elvis_lhs == null ? unit : tmp2_elvis_lhs;
    } else {
      tmp_1 = unit;
    }
    // Inline function 'kotlin.text.trim' call
    var this_0 = tmp_0 + ' ' + tmp_1;
    // Inline function 'kotlin.let' call
    var it = toString_1(trim_0(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    var tmp$ret$4 = german ? it : Lang_getInstance().qn(it);
    return to(tmp$ret$4, (j + 1 | 0) - i | 0);
  }
  if (article && n === 1.0)
    return null;
  if (n === 0.5 && !article && !$this.vm_1.n(t.m(i)))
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
    var tmp1_elvis_lhs = toDoubleOrNull(f.m(0));
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var tmp_1 = tmp_0;
    var tmp2_safe_receiver = toDoubleOrNull(f.m(1));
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
  var tmp4_safe_receiver = $this.wm_1.t1(w);
  return tmp4_safe_receiver == null ? null : tmp4_safe_receiver;
}
function fmt($this, v, german) {
  var tmp;
  if (v === Math_instance.sn(v)) {
    tmp = numberToLong(v).toString();
  } else {
    // Inline function 'kotlin.Long.div' call
    var this_0 = Math_instance.rn(v * 100);
    // Inline function 'kotlin.let' call
    var it = (toNumber(this_0) / 100.0).toString();
    tmp = german ? replace_0(it, _Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(44)) : it;
  }
  return tmp;
}
function Found(match, name, amount, from, to, state) {
  this.tn_1 = match;
  this.un_1 = name;
  this.vn_1 = amount;
  this.wn_1 = from;
  this.xn_1 = to;
  this.yn_1 = state;
}
function toBuy($this, heard) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = heard.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp;
    if (element.ol_1.equals(State_BUY_getInstance())) {
      // Inline function 'kotlin.text.isNotEmpty' call
      var this_0 = element.ml_1.ao_1;
      tmp = charSequenceLength(this_0) > 0;
    } else {
      tmp = false;
    }
    if (tmp) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast_0(mapCapacity(collectionSizeOrDefault(destination, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element_0.ml_1.zn_1, element_0.ml_1.ao_1);
    destination_0.v3(pair.x9_1, pair.y9_1);
  }
  return destination_0;
}
function twoFoods($this, m) {
  if (!m.ui_1.equals(How_COMPOUND_getInstance()))
    return null;
  if (m.si_1 === 'zwiebellauch')
    return null;
  var inductionVariable = 4;
  var last = m.si_1.length - 4 | 0;
  if (inductionVariable <= last)
    $l$loop_0: do {
      var cut = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp0_elvis_lhs = FoodLexicon_getInstance().al(substring(m.si_1, 0, cut));
      var tmp;
      if (tmp0_elvis_lhs == null) {
        continue $l$loop_0;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var a = tmp;
      var tmp1_elvis_lhs = FoodLexicon_getInstance().al(substring_0(m.si_1, cut));
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        continue $l$loop_0;
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      var b = tmp_0;
      var tmp0 = listOf_0([a, b]);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp_1;
        if (isInterface(tmp0, Collection)) {
          tmp_1 = tmp0.s();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.i();
        while (_iterator__ex2g4s.j()) {
          var element = _iterator__ex2g4s.k();
          if (!(Pantry_getInstance().go(element.ri_1.ig_1) === _get_VEGETABLES__opyr15(FoodListener_getInstance()))) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      if (tmp$ret$0)
        return to(a, b);
    }
     while (!(cut === last));
  return null;
}
function _get_VEGETABLES__opyr15($this) {
  var tmp0 = $this.cm_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('VEGETABLES', 1, tmp, FoodListener$_get_VEGETABLES_$ref_p1y8ti(), null);
  return tmp0.q1();
}
function nameOf($this, m, german, region) {
  var tmp;
  if (m.ui_1.equals(How_COMPOUND_getInstance()) && m.ti_1 >= 0.86) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_0 = m.si_1;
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
    tmp = m.ri_1.pi(german, region);
  }
  return tmp;
}
function runningOut($this, marks, from) {
  var tmp;
  var tmp0_safe_receiver = getOrNull_0(marks, from);
  if (contains_1($this.yl_1, tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kl_1)) {
    // Inline function 'kotlin.collections.takeWhile' call
    var this_0 = drop(marks, from + 1 | 0);
    var list = ArrayList_init_$Create$();
    var _iterator__ex2g4s = this_0.i();
    $l$loop: while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (!!item.jl_1.equals(Kind_BREAK_getInstance()))
        break $l$loop;
      list.g(item);
    }
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(list, Collection)) {
        tmp_0 = list.s();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$2 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = list.i();
      while (_iterator__ex2g4s_0.j()) {
        var element = _iterator__ex2g4s_0.k();
        if (setOf_0(['leer', 'l\xE4\xE4r', 'l\xE4r', 'alle', 'empty']).n(element.kl_1)) {
          tmp$ret$2 = true;
          break $l$block_0;
        }
      }
      tmp$ret$2 = false;
    }
    tmp = tmp$ret$2;
  } else {
    tmp = false;
  }
  return tmp;
}
function inPlace($this, marks, i) {
  var tmp0_safe_receiver = getOrNull_0(marks, i - 1 | 0);
  if (!contains_1($this.fm_1, tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kl_1))
    return false;
  var tmp1_safe_receiver = FoodLexicon_getInstance().zk(marks.m(i).kl_1, true);
  var how = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ui_1;
  return how == null || equals(how, How_SOUND_getInstance()) || (!equals(how, How_EXACT_getInstance()) && !(FoodLexicon_getInstance().cl(marks.m(i).kl_1) == null));
}
function matchAt($this, marks, i, german, listing, afterAmount) {
  if (german && (listing || afterAmount)) {
    var tmp0_safe_receiver = FoodLexicon_getInstance().cl(marks.m(i).kl_1);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      var tmp_1;
      if (tmp0_safe_receiver.ti_1 >= 0.86) {
        var tmp0_safe_receiver_0 = FoodLexicon_getInstance().zk(marks.m(i).kl_1, true);
        tmp_1 = !equals(tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.ui_1, How_EXACT_getInstance());
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_safe_receiver = tmp;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return to(tmp1_safe_receiver, 1);
    }
  }
  var n = 0;
  while (n < 4 && (i + n | 0) < marks.l() && (marks.m(i + n | 0).jl_1.equals(Kind_WORD_getInstance()) || (n > 0 && setOf_0([Kind_CHATTER_getInstance(), Kind_LINK_getInstance()]).n(marks.m(i + n | 0).jl_1)))) {
    n = n + 1 | 0;
  }
  var inductionVariable = n;
  if (1 <= inductionVariable)
    $l$loop: do {
      var len = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      if (!marks.m((i + len | 0) - 1 | 0).jl_1.equals(Kind_WORD_getInstance()))
        continue $l$loop;
      var tmp_2 = marks.n1(i, i + len | 0);
      var name = joinToString_0(tmp_2, ' ', VOID, VOID, VOID, VOID, FoodListener$matchAt$lambda);
      var tmp2_safe_receiver = FoodLexicon_getInstance().zk(name, german);
      if (tmp2_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        return to(tmp2_safe_receiver, len);
      }
      if (len === 2) {
        var tmp3_safe_receiver = FoodLexicon_getInstance().zk(replace(name, ' ', ''), german);
        var tmp_3;
        if (tmp3_safe_receiver == null) {
          tmp_3 = null;
        } else {
          // Inline function 'kotlin.takeIf' call
          var tmp_4;
          if (tmp3_safe_receiver.ui_1.equals(How_EXACT_getInstance())) {
            tmp_4 = tmp3_safe_receiver;
          } else {
            tmp_4 = null;
          }
          tmp_3 = tmp_4;
        }
        var tmp4_safe_receiver = tmp_3;
        if (tmp4_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          return to(tmp4_safe_receiver, len);
        }
      }
    }
     while (1 <= inductionVariable);
  var w = marks.m(i).kl_1;
  if (FoodLexicon_getInstance().il(w, german))
    return null;
  if (german && (listing || afterAmount)) {
    var tmp5_safe_receiver = FoodLexicon_getInstance().cl(w);
    var tmp_5;
    if (tmp5_safe_receiver == null) {
      tmp_5 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_6;
      if (tmp5_safe_receiver.ti_1 >= 0.86) {
        tmp_6 = tmp5_safe_receiver;
      } else {
        tmp_6 = null;
      }
      tmp_5 = tmp_6;
    }
    var tmp6_safe_receiver = tmp_5;
    if (tmp6_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return to(tmp6_safe_receiver, 1);
    }
  }
  var tmp7_safe_receiver = FoodLexicon_getInstance().bl(w);
  if (tmp7_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return to(tmp7_safe_receiver.wi(VOID, VOID, tmp7_safe_receiver.ti_1 + (afterAmount ? 0.07 : 0.0)), 1);
  }
  if (!listing && !afterAmount)
    return null;
  var near = FoodLexicon_getInstance().fl(w);
  var tmp8_elvis_lhs = firstOrNull(near);
  var tmp_7;
  if (tmp8_elvis_lhs == null) {
    return null;
  } else {
    tmp_7 = tmp8_elvis_lhs;
  }
  var best = tmp_7;
  var tmp0 = drop(near, 1);
  var tmp$ret$12;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!(element.ri_1.hg_1 == best.ri_1.hg_1)) {
        tmp$ret$12 = element;
        break $l$block;
      }
    }
    tmp$ret$12 = null;
  }
  var rival = tmp$ret$12;
  if (!(rival == null) && best.ti_1 - rival.ti_1 < 0.05)
    return null;
  var score = best.ti_1 + (afterAmount ? 0.04 : 0.0);
  var tmp_8;
  if (score >= 0.86) {
    // Inline function 'kotlin.comparisons.minOf' call
    var tmp$ret$13 = Math.min(score, 0.94);
    tmp_8 = to(best.wi(VOID, VOID, tmp$ret$13), 1);
  } else {
    tmp_8 = null;
  }
  return tmp_8;
}
function misheardAt($this, marks, i, german, guess) {
  if (german) {
    // Inline function 'kotlin.comparisons.minOf' call
    var b = marks.l() - i | 0;
    var inductionVariable = Math.min(3, b);
    if (1 <= inductionVariable)
      $l$loop_0: do {
        var len = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var tmp;
        var tmp0 = marks.n1(i, i + len | 0);
        var tmp$ret$1;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_0;
          if (isInterface(tmp0, Collection)) {
            tmp_0 = tmp0.s();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$1 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.i();
          while (_iterator__ex2g4s.j()) {
            var element = _iterator__ex2g4s.k();
            if (element.jl_1.equals(Kind_AMOUNT_getInstance()) || element.jl_1.equals(Kind_BREAK_getInstance())) {
              tmp$ret$1 = true;
              break $l$block_0;
            }
          }
          tmp$ret$1 = false;
        }
        if (tmp$ret$1) {
          tmp = true;
        } else {
          tmp = !marks.m((i + len | 0) - 1 | 0).jl_1.equals(Kind_WORD_getInstance());
        }
        if (tmp)
          continue $l$loop_0;
        var tmp_1 = FoodLexicon_getInstance();
        var tmp_2 = marks.n1(i, i + len | 0);
        var tmp0_elvis_lhs = tmp_1.cl(joinToString_0(tmp_2, ' ', VOID, VOID, VOID, VOID, FoodListener$misheardAt$lambda));
        var tmp_3;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop_0;
        } else {
          tmp_3 = tmp0_elvis_lhs;
        }
        var m = tmp_3;
        if (guess || m.ti_1 >= 0.86)
          return to(m, len);
      }
       while (1 <= inductionVariable);
  }
  if (!guess || $this.em_1.n(marks.m(i).kl_1) || FoodLexicon_getInstance().il(marks.m(i).kl_1, german))
    return null;
  var tmp0_0 = FoodLexicon_getInstance().dl(marks.m(i).kl_1, 1, true);
  var tmp$ret$4;
  $l$block_1: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s_0 = tmp0_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      if (element_0.ti_1 >= 0.7) {
        tmp$ret$4 = element_0;
        break $l$block_1;
      }
    }
    tmp$ret$4 = null;
  }
  var tmp1_safe_receiver = tmp$ret$4;
  var tmp_4;
  if (tmp1_safe_receiver == null) {
    tmp_4 = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.comparisons.minOf' call
    var a = tmp1_safe_receiver.ti_1;
    var tmp$ret$5 = Math.min(a, 0.8);
    tmp_4 = to(tmp1_safe_receiver.wi(VOID, VOID, tmp$ret$5), 1);
  }
  return tmp_4;
}
function lastFood($this, found) {
  var tmp0_safe_receiver = lastOrNull(found);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.xn_1;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function foodAhead($this, marks, from, german) {
  var inductionVariable = from;
  var last = marks.l();
  if (inductionVariable < last)
    do {
      var j = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      switch (marks.m(j).jl_1.y1_1) {
        case 1:
          if (!FoodLexicon_getInstance().il(marks.m(j).kl_1, german))
            return true;
          break;
        case 11:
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
    var inductionVariable = tmp0.gb_1;
    var last = tmp0.hb_1;
    var step = tmp0.ib_1;
    if (step > 0 && inductionVariable <= last || (step < 0 && last <= inductionVariable))
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        var it = element;
        if (marks.m(it).jl_1.equals(Kind_BREAK_getInstance()) && !contains_3(',', marks.m(it).kl_1)) {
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
function newClause($this, marks, before, at) {
  if (!marks.m(at).jl_1.equals(Kind_BUY_getInstance()) && !$this.en_1.n(marks.m(at).kl_1))
    return false;
  // Inline function 'kotlin.collections.dropWhile' call
  var this_0 = drop(marks, at + 1 | 0);
  var yielding = false;
  var list = ArrayList_init_$Create$();
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    if (yielding) {
      list.g(item);
    } else {
      if (!(item.jl_1.equals(Kind_CHATTER_getInstance()) || item.jl_1.equals(Kind_AMOUNT_getInstance()) || FoodListener_getInstance().qm_1.n(item.kl_1))) {
        list.g(item);
        yielding = true;
      }
    }
  }
  var ahead = firstOrNull(list);
  if (!equals(ahead == null ? null : ahead.jl_1, Kind_WORD_getInstance()))
    return false;
  var between = marks.n1(before.xn_1, at);
  var tmp;
  var tmp_0;
  if (!before.yn_1.equals(State_HAVE_getInstance())) {
    tmp_0 = true;
  } else {
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_1;
      if (isInterface(between, Collection)) {
        tmp_1 = between.s();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$2 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = between.i();
      while (_iterator__ex2g4s_0.j()) {
        var element = _iterator__ex2g4s_0.k();
        if (element.jl_1.equals(Kind_LINK_getInstance()) && !FoodListener_getInstance().qm_1.n(element.kl_1)) {
          tmp$ret$2 = true;
          break $l$block_0;
        }
      }
      tmp$ret$2 = false;
    }
    tmp_0 = tmp$ret$2;
  }
  if (tmp_0) {
    tmp = true;
  } else {
    var tmp1_safe_receiver = lastOrNull(between);
    tmp = contains_1($this.rm_1, tmp1_safe_receiver == null ? null : tmp1_safe_receiver.kl_1);
  }
  return tmp;
}
function plural($this, marks, from, to, m) {
  var tmp;
  if ($this.in_1.n(m.kl_1) || setOf_0(['fehlen', 'nicht', 'nicht mehr']).n(m.kl_1)) {
    tmp = true;
  } else {
    var tmp0 = marks.n1(from, to);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.s();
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
        if (setOf_0(['sind', 'are', 'were', 'waren']).n(element.kl_1)) {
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
function linked($this, marks, clause, amounts) {
  var out = ArrayList_init_$Create$();
  var next = null;
  var _iterator__ex2g4s = asReversed(clause).i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var f = _iterator__ex2g4s.k();
    var n = next;
    var tmp;
    if (!(n == null)) {
      var tmp0 = marks.n1(f.xn_1, n.wn_1);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.s();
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
          if (!element.jl_1.equals(Kind_LINK_getInstance()) && !(element.kl_1 === ',') && !FoodListener_getInstance().mn_1.n(element.kl_1) && !(amounts && element.jl_1.equals(Kind_AMOUNT_getInstance()))) {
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
function linked$default($this, marks, clause, amounts, $super) {
  amounts = amounts === VOID ? false : amounts;
  return linked($this, marks, clause, amounts);
}
function set_0($this, s) {
  return toHashSet(split(s, charArrayOf([_Char___init__impl__6a9atx(32)])));
}
function _get_ENGLISH_UNITS__c2zodt($this) {
  return set_0($this, 'can cans tin tins pack packs packet packets packages package bag bags jar jars bottle bottles bunch bunches box boxes carton cartons slice slices clove cloves head heads stick sticks handful cup cups tub tubs bar bars loaf loaves');
}
function sam$kotlin_Comparator$0_6(function_0) {
  this.ho_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_6).a9 = function (a, b) {
  return this.ho_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).h2 = function () {
  return this.ho_1;
};
protoOf(sam$kotlin_Comparator$0_6).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_6).hashCode = function () {
  return hashCode_0(this.h2());
};
function sort$names(sure, s) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = sure.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.ol_1.equals(s)) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    var tmp$ret$3 = item.ml_1.zn_1;
    destination_0.g(tmp$ret$3);
  }
  return destination_0;
}
function forShopping$wanted(l) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = l.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.ol_1.equals(State_BUY_getInstance()) || element.ol_1.equals(State_GONE_getInstance())) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    var tmp$ret$3 = item.ml_1;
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
    $units.v3(element, short);
  }
  return Unit_instance;
}
function FoodListener$mark$lambda(it) {
  return it.q1();
}
function FoodListener$VEGETABLES$delegate$lambda() {
  return Pantry_getInstance().go('Lauch');
}
function FoodListener$_get_VEGETABLES_$ref_p1y8ti() {
  return function (p0) {
    return _get_VEGETABLES__opyr15(p0);
  };
}
function FoodListener$matchAt$lambda(it) {
  return it.kl_1;
}
function FoodListener$misheardAt$lambda(it) {
  return it.kl_1;
}
function FoodListener$PHRASES$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.x9_1.l();
  var tmp$ret$1 = a.x9_1.l();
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
function Kind_USED_getInstance() {
  Kind_initEntries();
  return Kind_USED_instance;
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
function State_USED_getInstance() {
  State_initEntries();
  return State_USED_instance;
}
function State_TALK_getInstance() {
  State_initEntries();
  return State_TALK_instance;
}
function FoodListener() {
  FoodListener_instance = this;
  this.xl_1 = 0.86;
  this.yl_1 = setOf_0(['ist', 'sind', 'isch', 'si', "sind's", 'is', 'are', 'war', 'waren']);
  this.zl_1 = Regex_init_$Create$_0('[,;.]|\\s(?:und|oder|sowie|u|and|or)\\s');
  this.am_1 = Regex_init_$Create$('(?:^|[^\\p{L}])(?:ich|wir|mir|i|we|brauche|brauchen|bruche|bruuche|need|m\xFCssen|muss|noch|no|auch|kaufen|chaufe|buy|bitte|please|ein|eine|einen|some|any)(?!\\p{L})', RegexOption_IGNORE_CASE_getInstance());
  this.bm_1 = setOf_0(['davon', 'devo', 'dervo', 'of it', 'of these', 'of those']);
  var tmp = this;
  tmp.cm_1 = lazy(FoodListener$VEGETABLES$delegate$lambda);
  this.dm_1 = setOf_0(['neue', 'neuen', 'neui', 'neus', 'neu', 'n\xF6i', 'n\xF6ii', 'new']);
  this.em_1 = set_0(this, 'seife shampoo zahnpasta zahnb\xFCrste zahnb\xFCrsten waschmittel abwaschmittel sp\xFClmittel putzmittel haushaltspapier k\xFCchenrolle wc-papier toilettenpapier klopapier taschent\xFCcher servietten windeln batterien kerzen alufolie backpapier frischhaltefolie abfalls\xE4cke m\xFCllbeutel duschgel deo rasierer watte pflaster schw\xE4mme lappen katzenfutter hundefutter blumen soap toothpaste toothbrush detergent napkins diapers batteries candles foil tissues');
  this.fm_1 = setOf_0(['in', 'nach', 'aus']);
  this.gm_1 = 0.8;
  this.hm_1 = Regex_init_$Create$('\\bpepperoni\\b', RegexOption_IGNORE_CASE_getInstance());
  this.im_1 = set_0(this, 'was wo wie wer wann warum wieso weshalb welche welcher welches hast haben habt hat gibt gibts brauchen brauchst brauche soll sollen kann k\xF6nnen hei het hesch bruuche what where how who why which do does is are did can should');
  this.jm_1 = set_0(this, 'habe hab haben hat ha hei h\xE4nd have got');
  this.km_1 = Regex_init_$Create$('\\bb[e\xE4]cher[- ]?rahmen\\b', RegexOption_IGNORE_CASE_getInstance());
  this.lm_1 = Regex_init_$Create$('\\bhalb[- ]?(?:wei(?:ss|\xDF|s)|wies|wiss|wis)(?:es|e|em|en)?(?:[- ]?(?:mehl|meel|mal|m\xE4u|mau))?(?![\\p{L}])', RegexOption_IGNORE_CASE_getInstance());
  this.mm_1 = Regex_init_$Create$('(^|[.!?] )(?:set no|setno|setna|setner|said no|set)(?= \\p{L})', RegexOption_IGNORE_CASE_getInstance());
  this.nm_1 = Regex_init_$Create$('\\b(?:old|out|oud)[- ]?milk\\b', RegexOption_IGNORE_CASE_getInstance());
  this.om_1 = Regex_init_$Create$('(^|[^\\p{L}])cr[e\xE8\xE9]me? fr(?:esh|\xE4sch|esch|ech|isch)(?![\\p{L}])', RegexOption_IGNORE_CASE_getInstance());
  this.pm_1 = Regex_init_$Create$('\\b(?:wie|swiss|sweat|sweet) potato(?:es|s)?\\b', RegexOption_IGNORE_CASE_getInstance());
  this.qm_1 = setOf_0(['noch', 'auch', 'also']);
  this.rm_1 = setOf_0(['ich', 'wir', 'i', 'we', 'es', 'mir', 'uns']);
  this.sm_1 = Regex_init_$Create$_0("\\d+/\\d+|\\d+(?:[.,]\\d+)?|[\\p{L}][\\p{L}\\d'&-]*|[,.;:!?]");
  this.tm_1 = Regex_init_$Create$_0('\\s+[\u2013\u2014]\\s+|\\n');
  this.um_1 = set_0(this, 'ein eine einen einem einer eines e en es a an one');
  this.vm_1 = set_0(this, 'halb halbe halber halbes halben haub haube haubi haubs half');
  this.wm_1 = mapOf([to('zwei', 2), to('zwo', 2), to('zw\xF6i', 2), to('zw\xF6u', 2), to('drei', 3), to('dr\xFC', 3), to('dr\xFC\xFC', 3), to('vier', 4), to('vieri', 4), to('f\xFCnf', 5), to('f\xFCf', 5), to('sechs', 6), to('s\xE4chs', 6), to('sieben', 7), to('sibe', 7), to('acht', 8), to('neun', 9), to('n\xFCn', 9), to('zehn', 10), to('z\xE4h', 10), to('elf', 11), to('zw\xF6lf', 12), to('two', 2), to('three', 3), to('four', 4), to('five', 5), to('six', 6), to('seven', 7), to('eight', 8), to('nine', 9), to('ten', 10), to('twelve', 12), to('beide', 2), to('both', 2)]);
  var tmp_0 = this;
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
    var tmp_1;
    if (_get_ENGLISH_UNITS__c2zodt(FoodListener_getInstance()).n(w) || w === 'handvoll') {
      tmp_1 = w;
    } else {
      // Inline function 'kotlin.text.replaceFirstChar' call
      var tmp_2;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(w) > 0) {
        // Inline function 'kotlin.text.uppercase' call
        var this_1 = charCodeAt(w, 0);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var tmp$ret$4 = toString(this_1).toUpperCase();
        tmp_2 = toString_1(tmp$ret$4) + substring_0(w, 1);
      } else {
        tmp_2 = w;
      }
      tmp_1 = tmp_2;
    }
    // Inline function 'kotlin.collections.set' call
    var value = tmp_1;
    this_0.v3(w, value);
  }
  var _iterator__ex2g4s_0 = listOf_0([to('essl\xF6ffel', 'EL'), to('l\xF6ffel', 'EL'), to('teel\xF6ffel', 'TL'), to('el', 'EL'), to('tl', 'TL'), to('tbsp', 'tbsp'), to('tsp', 'tsp'), to('tablespoon', 'tbsp'), to('tablespoons', 'tbsp'), to('teaspoon', 'tsp'), to('teaspoons', 'tsp'), to('pfund', 'Pfund')]).i();
  while (_iterator__ex2g4s_0.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_0.k();
    var w_0 = _destruct__k2r9zo.z9();
    var short = _destruct__k2r9zo.aa();
    // Inline function 'kotlin.collections.set' call
    this_0.v3(w_0, short);
  }
  tmp_0.xm_1 = this_0;
  this.ym_1 = mapOf([to('pack', 'Pack'), to('packs', 'Pack'), to('can', 'Dose'), to('cans', 'Dosen'), to('bag', 'Beutel'), to('bags', 'Beutel'), to('bottle', 'Flasche'), to('bottles', 'Flaschen'), to('jar', 'Glas'), to('jars', 'Gl\xE4ser'), to('box', 'Schachtel'), to('boxes', 'Schachteln'), to('slice', 'Scheibe'), to('slices', 'Scheiben')]);
  this.zm_1 = set_0(this, 'grosse grosser grosses grossen kleine kleiner kleines kleinen ganze ganzer ganzes ganzen volle voller volles vollen gute guter gutes guten offene offenes offener angebrochene angebrochenes angebrochener large small big whole full open');
  this.an_1 = set_0(this, 'kein keine keinen keiner keinem keis keini ke kes kei keni weder no without ohne');
  this.bn_1 = set_0(this, 'leer l\xE4\xE4r l\xE4r alle ausgegangen weggeworfen weggeschmissen fortgeworfen fortgeschmissen entsorgt verschimmelt abgelaufen schimmlig fehlt fehlen f\xE4hle f\xE4hlt weg nicht empty gone expired mouldy moldy missing');
  this.cn_1 = set_0(this, 'gebraucht verbraucht aufgebraucht benutzt verwendet gegessen brucht bruucht ufbrucht gg\xE4sse g\xE4sse used eaten');
  this.dn_1 = set_0(this, 'verbraucht aufgebraucht ufbrucht');
  this.en_1 = set_0(this, 'fehlt fehlen f\xE4hle f\xE4hlt missing');
  this.fn_1 = set_0(this, 'gestern m\xF6chte m\xF6chten will wollen w\xF6tt h\xE4tte h\xE4tten lust rezept mag magst m\xF6gen liebe schmeckt schmecken schmeckte yesterday ate want wants wish recipe craving taste tastes');
  this.gn_1 = listOf_0(['auf die liste', 'auf der liste', 'auf die einkaufsliste', 'auf den einkaufszettel', 'uf d liste', 'uf d ichoufsliste', 'on the list', 'to the list', 'on the shopping list', 'to the shopping list']);
  this.hn_1 = set_0(this, 'brauche brauchen bruche bruuche kaufen kaufe kauf kauft chaufe chauf einkaufen besorgen poschte need buy schreib schreibe schriib schrib');
  this.in_1 = plus_1(set_0(this, 'kaufen einkaufen besorgen chaufe poschte'), this.gn_1);
  this.jn_1 = set_0(this, 'nein quatsch falsch korrektur sorry \xE4xg\xFCsi nope wait');
  this.kn_1 = set_0(this, 'aber sondern daf\xFCr jedoch but however though');
  this.ln_1 = set_0(this, 'und oder sowie plus noch auch and or also');
  this.mn_1 = set_0(this, 'der die das den dem des the a an ein eine einen mein meine my d s');
  this.nn_1 = minus(set_0(this, 'ich du er sie es wir ihr man mir mich uns i we you they he she it me us habe hab haben hat hatte ha hei hesch h\xE4nd have has had got get ive ist sind war waren sein gibt da dort hier is are was were there here am im in auf vom von zum zur zu mit bei bi of on at to from with for der die das den dem des dieser diese dieses the this that these those a an ein eine einen einem einer d s e etwa circa ca ungef\xE4hr \xF6ppe rund about around roughly klar genau okay ok bitte danke schreib schreibe schribe schriib muss m\xFCssen m\xFCesse mues m\xFCesse m\xFCend sollten sollte write put must etwas bisschen wenig viel viele einige mehrere paar ganz sehr so nur schon wohl ja jo mal halt eben gerade jetzt dann also \xE4hm \xE4h hm \xF6h uh um well some any few lots lot couple just still frische frischer frisches frischen frisch grosse grosser grosses grossen kleine kleiner kleines kleinen reife reifen reifer fresh large small big ripe opened no \xF6ppis chli chlii bitzeli es en mini my mein meine meinen unser unsere au\xDFerdem ausserdem zus\xE4tzlich k\xFChlschrank keller schrank vorratsschrank gefrierfach fridge freezer cupboard pantry'), this.an_1);
  this.on_1 = Regex_init_$Create$_0("\\b(ich hab|wir haben|es hat|hat es|es het|het es|mir hei|hab|habe|haben|ha|h\xE4nd|es gibt|da ist|da sind|hier ist|hier sind|i have|we have|i've got|we've got|there is|there are|got|k\xFChlschrank|keller|vorrat|schrank|fridge|freezer|pantry|cupboard)\\b");
  var tmp_3 = this;
  var tmp_4 = [to('das hier', Kind_POINTING_getInstance()), to('das da', Kind_POINTING_getInstance()), to('die hier', Kind_POINTING_getInstance()), to('die da', Kind_POINTING_getInstance()), to('der hier', Kind_POINTING_getInstance()), to('davon', Kind_POINTING_getInstance()), to('devo', Kind_POINTING_getInstance()), to('dervo', Kind_POINTING_getInstance()), to('von denen', Kind_POINTING_getInstance()), to('vo dene', Kind_POINTING_getInstance()), to('von diesen sachen', Kind_POINTING_getInstance())];
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = listOf_0(['dem', 'diesen', 'diesem', 'd\xE4m']);
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = tmp0.i();
  while (_iterator__ex2g4s_1.j()) {
    var element = _iterator__ex2g4s_1.k();
    // Inline function 'kotlin.collections.map' call
    var this_2 = listOf_0(['haben', 'habe', 'hat', 'sind', 'hei', 'h\xE4nd']);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_2 = this_2.i();
    while (_iterator__ex2g4s_2.j()) {
      var item = _iterator__ex2g4s_2.k();
      var tmp$ret$10 = to('von ' + element + ' ' + item, Kind_POINTING_getInstance());
      destination_0.g(tmp$ret$10);
    }
    var list = plus_0(destination_0, to('von ' + element + ' hier', Kind_POINTING_getInstance()));
    addAll(destination, list);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp_5 = copyToArray(destination);
  var tmp_6 = [to('hiervon', Kind_POINTING_getInstance()), to('dieses da', Kind_POINTING_getInstance()), to('diese da', Kind_POINTING_getInstance()), to('of these', Kind_POINTING_getInstance()), to('of those', Kind_POINTING_getInstance()), to('of this', Kind_POINTING_getInstance()), to('this one', Kind_POINTING_getInstance()), to('these ones', Kind_POINTING_getInstance()), to('that one', Kind_POINTING_getInstance()), to('keine mehr', Kind_GONE_getInstance()), to('keinen mehr', Kind_GONE_getInstance()), to('kein mehr', Kind_GONE_getInstance()), to('keins mehr', Kind_GONE_getInstance()), to('nicht mehr', Kind_GONE_getInstance()), to('ging aus', Kind_GONE_getInstance()), to('geht aus', Kind_GONE_getInstance()), to('run out of', Kind_NEGATION_getInstance()), to('ran out of', Kind_NEGATION_getInstance()), to('out of', Kind_NEGATION_getInstance()), to('all gone', Kind_GONE_getInstance()), to('used up', Kind_GONE_getInstance()), to('is out', Kind_GONE_getInstance()), to("don't have any", Kind_NEGATION_getInstance()), to("don't have", Kind_NEGATION_getInstance()), to('do not have', Kind_NEGATION_getInstance()), to("haven't got", Kind_NEGATION_getInstance()), to('have no', Kind_NEGATION_getInstance()), to('nicht vergessen', Kind_CHATTER_getInstance()), to('nicht nur', Kind_CHATTER_getInstance()), to('nicht so viel', Kind_CHATTER_getInstance()), to('alle beide', Kind_CHATTER_getInstance()), to('ich meine', Kind_CORRECTION_getInstance()), to('ich meinte', Kind_CORRECTION_getInstance()), to('besser gesagt', Kind_CORRECTION_getInstance()), to('i mean', Kind_CORRECTION_getInstance()), to('i meant', Kind_CORRECTION_getInstance()), to('oder nein', Kind_CORRECTION_getInstance()), to('ach nein', Kind_CORRECTION_getInstance()), to('no wait', Kind_CORRECTION_getInstance()), to('oh no', Kind_CORRECTION_getInstance()), to('\xE4 nei', Kind_CORRECTION_getInstance()), to('nei', Kind_CORRECTION_getInstance())];
  // Inline function 'kotlin.collections.map' call
  var this_3 = this.gn_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var _iterator__ex2g4s_3 = this_3.i();
  while (_iterator__ex2g4s_3.j()) {
    var item_0 = _iterator__ex2g4s_3.k();
    var tmp$ret$17 = to(item_0, Kind_BUY_getInstance());
    destination_1.g(tmp$ret$17);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$20 = copyToArray(destination_1);
  // Inline function 'kotlin.collections.map' call
  var this_4 = listOf_0(arrayConcat([tmp_4, tmp_5, tmp_6, tmp$ret$20]));
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
  var _iterator__ex2g4s_4 = this_4.i();
  while (_iterator__ex2g4s_4.j()) {
    var item_1 = _iterator__ex2g4s_4.k();
    var p = item_1.z9();
    var k = item_1.aa();
    var tmp$ret$21 = to(split(p, charArrayOf([_Char___init__impl__6a9atx(32)])), k);
    destination_2.g(tmp$ret$21);
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_7 = FoodListener$PHRASES$lambda;
  var tmp$ret$24 = new sam$kotlin_Comparator$0_6(tmp_7);
  tmp_3.pn_1 = sortedWith(destination_2, tmp$ret$24);
}
protoOf(FoodListener).io = function (said, german) {
  var sentence = german ? said : Lang_getInstance().jo(said);
  var tmp = SpokenNumbers_getInstance();
  var tmp2 = this.lm_1;
  // Inline function 'kotlin.text.replace' call
  var replacement = 'Halbweissmehl';
  var tmp0 = tmp2.z7(sentence, replacement);
  var tmp2_0 = this.km_1;
  // Inline function 'kotlin.text.replace' call
  var replacement_0 = 'Becher Rahm';
  // Inline function 'kotlin.let' call
  var it = tmp2_0.z7(tmp0, replacement_0);
  var tmp_0;
  if (german) {
    var tmp2_1 = FoodListener_getInstance().mm_1;
    // Inline function 'kotlin.text.replace' call
    var replacement_1 = '$1Es hat noch';
    var tmp0_0 = tmp2_1.z7(it, replacement_1);
    var tmp2_2 = FoodListener_getInstance().nm_1;
    // Inline function 'kotlin.text.replace' call
    var replacement_2 = 'Hafermilch';
    var tmp0_1 = tmp2_2.z7(tmp0_0, replacement_2);
    var tmp2_3 = FoodListener_getInstance().pm_1;
    // Inline function 'kotlin.text.replace' call
    var replacement_3 = 'S\xFCsskartoffeln';
    var tmp0_2 = tmp2_3.z7(tmp0_1, replacement_3);
    var tmp2_4 = FoodListener_getInstance().om_1;
    // Inline function 'kotlin.text.replace' call
    var replacement_4 = '$1Cr\xE8me fra\xEEche';
    tmp_0 = tmp2_4.z7(tmp0_2, replacement_4);
  } else {
    tmp_0 = it;
  }
  var tmp0_3 = tmp_0;
  // Inline function 'kotlin.text.replace' call
  var tmp$ret$8 = Regex_init_$Create$_0('(\\d)\\s*(?=(?:g|kg|ml|dl|cl|l)\\b)').z7(tmp0_3, '$1 ');
  var tmp0_4 = tmp.uo(tmp$ret$8);
  // Inline function 'kotlin.text.replace' call
  var text = this.tm_1.z7(tmp0_4, ' , ');
  var tmp_1 = this.sm_1.x7(FoodLexicon_getInstance().vj(text));
  var t = toList_1(map(tmp_1, FoodListener$mark$lambda));
  var out = ArrayList_init_$Create$();
  var i = 0;
  $l$loop_0: while (i < t.l()) {
    var w = t.m(i);
    var tmp0_5 = this.pn_1;
    var tmp$ret$13;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0_5.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        var words = element.z9();
        var tmp_2;
        if ((i + words.l() | 0) <= t.l()) {
          var tmp0_6 = get_indices(words);
          var tmp$ret$10;
          $l$block_0: {
            // Inline function 'kotlin.collections.all' call
            var tmp_3;
            if (isInterface(tmp0_6, Collection)) {
              tmp_3 = tmp0_6.s();
            } else {
              tmp_3 = false;
            }
            if (tmp_3) {
              tmp$ret$10 = true;
              break $l$block_0;
            }
            var inductionVariable = tmp0_6.gb_1;
            var last = tmp0_6.hb_1;
            if (inductionVariable <= last)
              do {
                var element_0 = inductionVariable;
                inductionVariable = inductionVariable + 1 | 0;
                var it_0 = element_0;
                if (!(t.m(i + it_0 | 0) === words.m(it_0))) {
                  tmp$ret$10 = false;
                  break $l$block_0;
                }
              }
               while (!(element_0 === last));
            tmp$ret$10 = true;
          }
          tmp_2 = tmp$ret$10;
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp$ret$13 = element;
          break $l$block_1;
        }
      }
      tmp$ret$13 = null;
    }
    var phrase = tmp$ret$13;
    if (!(phrase == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = new Mark(phrase.y9_1, joinToString_0(phrase.x9_1, ' '));
      out.g(element_1);
      i = i + phrase.x9_1.l() | 0;
      continue $l$loop_0;
    }
    var amount = amountAt(this, t, i, german);
    if (!(amount == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_2 = new Mark(Kind_AMOUNT_getInstance(), joinToString_0(t.n1(i, i + amount.y9_1 | 0), ' '), amount.x9_1);
      out.g(element_2);
      i = i + amount.y9_1 | 0;
      continue $l$loop_0;
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var element_3 = new Mark(contains_3(',.;:!?', w) ? Kind_BREAK_getInstance() : this.kn_1.n(w) ? Kind_BREAK_getInstance() : this.an_1.n(w) && !(german && w === 'no') ? Kind_NEGATION_getInstance() : this.cn_1.n(w) ? Kind_USED_getInstance() : this.bn_1.n(w) ? reallyGone(this, t, i) ? Kind_GONE_getInstance() : Kind_CHATTER_getInstance() : this.fn_1.n(w) ? Kind_TALK_getInstance() : this.hn_1.n(w) ? Kind_BUY_getInstance() : this.jn_1.n(w) ? Kind_CORRECTION_getInstance() : this.ln_1.n(w) ? Kind_LINK_getInstance() : this.nn_1.n(w) ? Kind_CHATTER_getInstance() : Kind_WORD_getInstance(), w);
    out.g(element_3);
    i = i + 1 | 0;
  }
  return out;
};
protoOf(FoodListener).vo = function (said, german, region, guess) {
  var sentence = german ? said : Lang_getInstance().jo(said);
  var tmp;
  if (german && region.equals(Region_CH_getInstance())) {
    var tmp2 = this.hm_1;
    // Inline function 'kotlin.text.replace' call
    var replacement = 'Peperoni';
    tmp = tmp2.z7(sentence, replacement);
  } else {
    tmp = sentence;
  }
  var marks = this.io(tmp, german);
  var tmp_0;
  var tmp_1;
  var tmp$ret$1;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp_2;
    if (isInterface(marks, Collection)) {
      tmp_2 = marks.s();
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      tmp$ret$1 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = marks.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (element.jl_1.equals(Kind_AMOUNT_getInstance()) || element.jl_1.equals(Kind_BUY_getInstance())) {
        tmp$ret$1 = true;
        break $l$block_0;
      }
    }
    tmp$ret$1 = false;
  }
  if (tmp$ret$1) {
    tmp_1 = true;
  } else {
    var tmp$ret$3;
    $l$block_1: {
      // Inline function 'kotlin.collections.count' call
      var tmp_3;
      if (isInterface(marks, Collection)) {
        tmp_3 = marks.s();
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp$ret$3 = 0;
        break $l$block_1;
      }
      var count = 0;
      var _iterator__ex2g4s_0 = marks.i();
      while (_iterator__ex2g4s_0.j()) {
        var element_0 = _iterator__ex2g4s_0.k();
        if (element_0.jl_1.equals(Kind_WORD_getInstance()) && !(FoodLexicon_getInstance().zk(element_0.kl_1, german) == null)) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$3 = count;
    }
    tmp_1 = tmp$ret$3 >= 2;
  }
  if (tmp_1) {
    tmp_0 = true;
  } else {
    tmp_0 = this.on_1.u7(FoodLexicon_getInstance().vj(sentence));
  }
  var listing = tmp_0;
  var found = ArrayList_init_$Create$();
  var amount = null;
  var negated = null;
  var corrected = false;
  var clauseBuys = false;
  var again = null;
  var i = 0;
  $l$loop_2: while (i < marks.l()) {
    var m = marks.m(i);
    switch (m.jl_1.y1_1) {
      case 0:
        var last_0 = lastOrNull(found);
        var nextFood = foodAhead(this, marks, i + 1 | 0, german);
        if (corrected && !(last_0 == null) && !nextFood) {
          last_0.vn_1 = m.ll_1;
          corrected = false;
        } else {
          var tmp_4;
          var tmp_5;
          if (!nextFood && !(last_0 == null)) {
            var tmp1_safe_receiver = getOrNull_0(marks, i - 1 | 0);
            tmp_5 = contains_1(this.yl_1, tmp1_safe_receiver == null ? null : tmp1_safe_receiver.kl_1);
          } else {
            tmp_5 = false;
          }
          if (tmp_5) {
            var tmp2_safe_receiver = getOrNull_0(marks, i - 2 | 0);
            tmp_4 = (tmp2_safe_receiver == null ? null : tmp2_safe_receiver.kl_1) === 'es';
          } else {
            tmp_4 = false;
          }
          if (tmp_4)
            last_0.vn_1 = m.ll_1;
          else {
            var tmp_6;
            var tmp_7;
            if (!nextFood && !(last_0 == null)) {
              // Inline function 'kotlin.text.isEmpty' call
              var this_0 = last_0.vn_1;
              tmp_7 = charSequenceLength(this_0) === 0;
            } else {
              tmp_7 = false;
            }
            if (tmp_7) {
              var tmp0 = marks.n1(last_0.xn_1, i);
              var tmp$ret$6;
              $l$block_3: {
                // Inline function 'kotlin.collections.all' call
                var tmp_8;
                if (isInterface(tmp0, Collection)) {
                  tmp_8 = tmp0.s();
                } else {
                  tmp_8 = false;
                }
                if (tmp_8) {
                  tmp$ret$6 = true;
                  break $l$block_3;
                }
                var _iterator__ex2g4s_1 = tmp0.i();
                while (_iterator__ex2g4s_1.j()) {
                  var element_1 = _iterator__ex2g4s_1.k();
                  if (!(element_1.jl_1.equals(Kind_CHATTER_getInstance()) || element_1.jl_1.equals(Kind_BREAK_getInstance()))) {
                    tmp$ret$6 = false;
                    break $l$block_3;
                  }
                }
                tmp$ret$6 = true;
              }
              tmp_6 = tmp$ret$6;
            } else {
              tmp_6 = false;
            }
            if (tmp_6)
              last_0.vn_1 = m.ll_1;
            else {
              amount = m;
              // Inline function 'kotlin.takeIf' call
              var tmp_9;
              if (!nextFood) {
                tmp_9 = m;
              } else {
                tmp_9 = null;
              }
              again = tmp_9;
            }
          }
        }

        var tmp_10;
        var tmp_11;
        // Inline function 'kotlin.text.isNotEmpty' call

        var this_1 = m.ll_1;
        if (charSequenceLength(this_1) > 0) {
          tmp_11 = nextFood;
        } else {
          tmp_11 = false;
        }

        if (tmp_11) {
          tmp_10 = !equals(negated, State_BUY_getInstance());
        } else {
          tmp_10 = false;
        }

        if (tmp_10)
          negated = null;
        break;
      case 2:
        if (!equals(negated, State_TALK_getInstance()))
          negated = m.kl_1 === 'ohne' || m.kl_1 === 'without' ? State_TALK_getInstance() : State_GONE_getInstance();
        break;
      case 6:
        negated = State_TALK_getInstance();
        // Inline function 'kotlin.collections.filter' call

        // Inline function 'kotlin.collections.filterTo' call

        var destination = ArrayList_init_$Create$();
        var _iterator__ex2g4s_2 = found.i();
        while (_iterator__ex2g4s_2.j()) {
          var element_2 = _iterator__ex2g4s_2.k();
          var tmp_12;
          if (element_2.wn_1 >= lastBreak(FoodListener_getInstance(), marks, i)) {
            // Inline function 'kotlin.text.isEmpty' call
            var this_2 = element_2.vn_1;
            tmp_12 = charSequenceLength(this_2) === 0;
          } else {
            tmp_12 = false;
          }
          if (tmp_12) {
            destination.g(element_2);
          }
        }

        // Inline function 'kotlin.collections.forEach' call

        var _iterator__ex2g4s_3 = destination.i();
        while (_iterator__ex2g4s_3.j()) {
          var element_3 = _iterator__ex2g4s_3.k();
          element_3.yn_1 = State_TALK_getInstance();
        }

        break;
      case 7:
        var better = again;
        var tmp_13;
        if (!(better == null)) {
          var tmp3_safe_receiver = lastOrNull(found);
          var tmp4_safe_receiver = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.vn_1;
          var tmp_14;
          if (tmp4_safe_receiver == null) {
            tmp_14 = null;
          } else {
            // Inline function 'kotlin.text.isNotEmpty' call
            tmp_14 = charSequenceLength(tmp4_safe_receiver) > 0;
          }
          tmp_13 = tmp_14 === true;
        } else {
          tmp_13 = false;
        }

        if (tmp_13) {
          last(found).vn_1 = better.ll_1;
          again = null;
          amount = null;
        } else {
          // Inline function 'kotlin.collections.isNotEmpty' call
          corrected = !found.s();
        }

        break;
      case 9:
        var start = lastBreak(this, marks, i) + 1 | 0;
        if (m.kl_1 === '?' && this.im_1.n(marks.m(start).kl_1)) {
          // Inline function 'kotlin.collections.filter' call
          // Inline function 'kotlin.collections.filterTo' call
          var destination_0 = ArrayList_init_$Create$();
          var _iterator__ex2g4s_4 = found.i();
          while (_iterator__ex2g4s_4.j()) {
            var element_4 = _iterator__ex2g4s_4.k();
            if (element_4.wn_1 >= start && element_4.yn_1.equals(State_HAVE_getInstance())) {
              destination_0.g(element_4);
            }
          }
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s_5 = destination_0.i();
          while (_iterator__ex2g4s_5.j()) {
            var element_5 = _iterator__ex2g4s_5.k();
            element_5.yn_1 = State_TALK_getInstance();
          }
        }

        if (!equals(negated, State_BUY_getInstance()) || !contains_3(',:', m.kl_1))
          negated = null;
        var tmp_15;
        var tmp_16;
        if (!(m.kl_1 === ',') || amount == null || !(amount === getOrNull_0(marks, i - 1 | 0))) {
          tmp_16 = true;
        } else {
          var tmp0_0 = amount.ll_1;
          var tmp$ret$25;
          $l$block_4: {
            // Inline function 'kotlin.text.none' call
            var inductionVariable = 0;
            while (inductionVariable < charSequenceLength(tmp0_0)) {
              var element_6 = charSequenceGet(tmp0_0, inductionVariable);
              inductionVariable = inductionVariable + 1 | 0;
              if (isLetter(element_6)) {
                tmp$ret$25 = false;
                break $l$block_4;
              }
            }
            tmp$ret$25 = true;
          }
          tmp_16 = tmp$ret$25;
        }

        if (tmp_16) {
          tmp_15 = true;
        } else {
          tmp_15 = !foodAhead(this, marks, i + 1 | 0, german);
        }

        if (tmp_15)
          amount = null;
        break;
      case 5:
        // Inline function 'kotlin.collections.filter' call

        // Inline function 'kotlin.collections.filterTo' call

        var destination_1 = ArrayList_init_$Create$();
        var _iterator__ex2g4s_6 = found.i();
        while (_iterator__ex2g4s_6.j()) {
          var element_7 = _iterator__ex2g4s_6.k();
          if (element_7.wn_1 >= lastBreak(FoodListener_getInstance(), marks, i)) {
            destination_1.g(element_7);
          }
        }

        var clause = destination_1;
        // Inline function 'kotlin.collections.forEach' call

        var _iterator__ex2g4s_7 = linked$default(this, marks, clause).i();
        while (_iterator__ex2g4s_7.j()) {
          var element_8 = _iterator__ex2g4s_7.k();
          var tmp_17 = element_8;
          var tmp_18;
          // Inline function 'kotlin.text.isNotEmpty' call
          var this_3 = element_8.vn_1;
          if (charSequenceLength(this_3) > 0) {
            tmp_18 = State_USED_getInstance();
          } else {
            if (FoodListener_getInstance().dn_1.n(m.kl_1)) {
              tmp_18 = State_GONE_getInstance();
            } else {
              tmp_18 = State_TALK_getInstance();
            }
          }
          tmp_17.yn_1 = tmp_18;
        }

        break;
      case 3:
      case 4:
        var now = m.jl_1.equals(Kind_BUY_getInstance()) ? State_BUY_getInstance() : State_GONE_getInstance();
        // Inline function 'kotlin.collections.filter' call

        // Inline function 'kotlin.collections.filterTo' call

        var destination_2 = ArrayList_init_$Create$();
        var _iterator__ex2g4s_8 = found.i();
        while (_iterator__ex2g4s_8.j()) {
          var element_9 = _iterator__ex2g4s_8.k();
          if (element_9.wn_1 >= lastBreak(FoodListener_getInstance(), marks, i)) {
            destination_2.g(element_9);
          }
        }

        var clause_0 = destination_2;
        var tmp5_safe_receiver = lastOrNull(clause_0);
        var tmp_19;
        if (tmp5_safe_receiver == null) {
          tmp_19 = null;
        } else {
          // Inline function 'kotlin.takeUnless' call
          var tmp_20;
          if (!newClause(FoodListener_getInstance(), marks, tmp5_safe_receiver, i)) {
            tmp_20 = tmp5_safe_receiver;
          } else {
            tmp_20 = null;
          }
          tmp_19 = tmp_20;
        }

        var adjacent = tmp_19;
        var tmp_21;
        if (!(adjacent == null)) {
          var tmp0_1 = marks.n1(adjacent.xn_1, i);
          var tmp$ret$37;
          $l$block_6: {
            // Inline function 'kotlin.collections.none' call
            var tmp_22;
            if (isInterface(tmp0_1, Collection)) {
              tmp_22 = tmp0_1.s();
            } else {
              tmp_22 = false;
            }
            if (tmp_22) {
              tmp$ret$37 = true;
              break $l$block_6;
            }
            var _iterator__ex2g4s_9 = tmp0_1.i();
            while (_iterator__ex2g4s_9.j()) {
              var element_10 = _iterator__ex2g4s_9.k();
              if (element_10.jl_1.equals(Kind_AMOUNT_getInstance())) {
                tmp$ret$37 = false;
                break $l$block_6;
              }
            }
            tmp$ret$37 = true;
          }
          tmp_21 = tmp$ret$37;
        } else {
          tmp_21 = false;
        }

        if (tmp_21) {
          adjacent.yn_1 = now;
          if (plural(this, marks, adjacent.xn_1, i, m)) {
            // Inline function 'kotlin.collections.forEach' call
            var _iterator__ex2g4s_10 = linked(this, marks, clause_0, this.in_1.n(m.kl_1)).i();
            while (_iterator__ex2g4s_10.j()) {
              var element_11 = _iterator__ex2g4s_10.k();
              element_11.yn_1 = now;
            }
          }
        } else {
          var tmp_23;
          var tmp_24;
          if (m.jl_1.equals(Kind_BUY_getInstance()) && clause_0.s()) {
            var tmp6_safe_receiver = getOrNull_0(marks, i - 1 | 0);
            tmp_24 = contains_1(this.dm_1, tmp6_safe_receiver == null ? null : tmp6_safe_receiver.kl_1);
          } else {
            tmp_24 = false;
          }
          if (tmp_24) {
            // Inline function 'kotlin.collections.isNotEmpty' call
            tmp_23 = !found.s();
          } else {
            tmp_23 = false;
          }
          if (tmp_23)
            last(found).yn_1 = State_BUY_getInstance();
          else {
            if (m.jl_1.equals(Kind_BUY_getInstance()) || this.en_1.n(m.kl_1))
              negated = now;
          }
        }

        clauseBuys = m.jl_1.equals(Kind_BUY_getInstance());
        break;
      case 1:
        var tmp_25;
        if (equals(negated, State_BUY_getInstance())) {
          var tmp0_2 = marks.n1(lastFood(this, found), i);
          var tmp$ret$42;
          $l$block_8: {
            // Inline function 'kotlin.collections.any' call
            var tmp_26;
            if (isInterface(tmp0_2, Collection)) {
              tmp_26 = tmp0_2.s();
            } else {
              tmp_26 = false;
            }
            if (tmp_26) {
              tmp$ret$42 = false;
              break $l$block_8;
            }
            var _iterator__ex2g4s_11 = tmp0_2.i();
            while (_iterator__ex2g4s_11.j()) {
              var element_12 = _iterator__ex2g4s_11.k();
              if (FoodListener_getInstance().jm_1.n(element_12.kl_1)) {
                tmp$ret$42 = true;
                break $l$block_8;
              }
            }
            tmp$ret$42 = false;
          }
          tmp_25 = tmp$ret$42;
        } else {
          tmp_25 = false;
        }

        if (tmp_25)
          negated = null;
        var tmp_27;
        var tmp_28;
        var tmp_29;
        if (equals(negated, State_BUY_getInstance())) {
          var tmp7_safe_receiver = getOrNull_0(marks, i - 1 | 0);
          tmp_29 = !equals(tmp7_safe_receiver == null ? null : tmp7_safe_receiver.jl_1, Kind_BUY_getInstance());
        } else {
          tmp_29 = false;
        }

        if (tmp_29) {
          var tmp0_3 = marks.n1(lastFood(this, found), i);
          var tmp$ret$44;
          $l$block_10: {
            // Inline function 'kotlin.collections.any' call
            var tmp_30;
            if (isInterface(tmp0_3, Collection)) {
              tmp_30 = tmp0_3.s();
            } else {
              tmp_30 = false;
            }
            if (tmp_30) {
              tmp$ret$44 = false;
              break $l$block_10;
            }
            var _iterator__ex2g4s_12 = tmp0_3.i();
            while (_iterator__ex2g4s_12.j()) {
              var element_13 = _iterator__ex2g4s_12.k();
              if (element_13.jl_1.equals(Kind_BREAK_getInstance())) {
                tmp$ret$44 = true;
                break $l$block_10;
              }
            }
            tmp$ret$44 = false;
          }
          tmp_28 = tmp$ret$44;
        } else {
          tmp_28 = false;
        }

        if (tmp_28) {
          // Inline function 'kotlin.collections.takeWhile' call
          var this_4 = drop(marks, i + 1 | 0);
          var list = ArrayList_init_$Create$();
          var _iterator__ex2g4s_13 = this_4.i();
          $l$loop: while (_iterator__ex2g4s_13.j()) {
            var item = _iterator__ex2g4s_13.k();
            if (!(!item.jl_1.equals(Kind_BREAK_getInstance()) && !(item.kl_1 === 'und')))
              break $l$loop;
            list.g(item);
          }
          var tmp$ret$48;
          $l$block_12: {
            // Inline function 'kotlin.collections.any' call
            var tmp_31;
            if (isInterface(list, Collection)) {
              tmp_31 = list.s();
            } else {
              tmp_31 = false;
            }
            if (tmp_31) {
              tmp$ret$48 = false;
              break $l$block_12;
            }
            var _iterator__ex2g4s_14 = list.i();
            while (_iterator__ex2g4s_14.j()) {
              var element_14 = _iterator__ex2g4s_14.k();
              if (FoodListener_getInstance().jm_1.n(element_14.kl_1) || element_14.kl_1 === 'da') {
                tmp$ret$48 = true;
                break $l$block_12;
              }
            }
            tmp$ret$48 = false;
          }
          tmp_27 = tmp$ret$48;
        } else {
          tmp_27 = false;
        }

        if (tmp_27)
          negated = null;
        var tmp_32;
        var tmp_33;
        var tmp_34;
        var tmp_35;
        var tmp_36;
        var tmp_37;
        if (guess) {
          var tmp$ret$50;
          $l$block_13: {
            // Inline function 'kotlin.collections.count' call
            var tmp_38;
            if (isInterface(marks, Collection)) {
              tmp_38 = marks.s();
            } else {
              tmp_38 = false;
            }
            if (tmp_38) {
              tmp$ret$50 = 0;
              break $l$block_13;
            }
            var count_0 = 0;
            var _iterator__ex2g4s_15 = marks.i();
            while (_iterator__ex2g4s_15.j()) {
              var element_15 = _iterator__ex2g4s_15.k();
              if (element_15.jl_1.equals(Kind_WORD_getInstance())) {
                count_0 = count_0 + 1 | 0;
                checkCountOverflow(count_0);
              }
            }
            tmp$ret$50 = count_0;
          }
          tmp_37 = tmp$ret$50 === 1;
        } else {
          tmp_37 = false;
        }

        if (tmp_37) {
          tmp_36 = true;
        } else {
          tmp_36 = !(amount == null);
        }

        if (tmp_36) {
          tmp_35 = true;
        } else {
          tmp_35 = listing;
        }

        if (tmp_35) {
          tmp_34 = true;
        } else {
          tmp_34 = !(negated == null);
        }

        if (tmp_34) {
          tmp_33 = true;
        } else {
          tmp_33 = clauseBuys;
        }

        if (tmp_33) {
          tmp_32 = true;
        } else {
          // Inline function 'kotlin.collections.takeWhile' call
          var this_5 = drop(marks, i + 1 | 0);
          var list_0 = ArrayList_init_$Create$();
          var _iterator__ex2g4s_16 = this_5.i();
          $l$loop_0: while (_iterator__ex2g4s_16.j()) {
            var item_0 = _iterator__ex2g4s_16.k();
            if (!!item_0.jl_1.equals(Kind_BREAK_getInstance()))
              break $l$loop_0;
            list_0.g(item_0);
          }
          var tmp$ret$54;
          $l$block_15: {
            // Inline function 'kotlin.collections.any' call
            var tmp_39;
            if (isInterface(list_0, Collection)) {
              tmp_39 = list_0.s();
            } else {
              tmp_39 = false;
            }
            if (tmp_39) {
              tmp$ret$54 = false;
              break $l$block_15;
            }
            var _iterator__ex2g4s_17 = list_0.i();
            while (_iterator__ex2g4s_17.j()) {
              var element_16 = _iterator__ex2g4s_17.k();
              if (element_16.jl_1.equals(Kind_GONE_getInstance()) || element_16.jl_1.equals(Kind_BUY_getInstance())) {
                tmp$ret$54 = true;
                break $l$block_15;
              }
            }
            tmp$ret$54 = false;
          }
          tmp_32 = tmp$ret$54;
        }

        var slot = tmp_32;
        var tmp_40;
        if (german && inPlace(this, marks, i)) {
          tmp_40 = null;
        } else {
          var tmp8_elvis_lhs = matchAt(this, marks, i, german, listing, !(amount == null));
          tmp_40 = tmp8_elvis_lhs == null ? slot ? misheardAt(this, marks, i, german, guess) : null : tmp8_elvis_lhs;
        }

        var hit = tmp_40;
        if (!(hit == null)) {
          var match = hit.z9();
          var len = hit.aa();
          if (corrected) {
            removeLastOrNull(found);
            corrected = false;
          }
          again = null;
          var before = lastOrNull(found);
          var tmp_41;
          var tmp_42;
          var tmp_43;
          var tmp_44;
          var tmp9_safe_receiver = amount;
          var tmp10_safe_receiver = tmp9_safe_receiver == null ? null : tmp9_safe_receiver.ll_1;
          var tmp_45;
          if (tmp10_safe_receiver == null) {
            tmp_45 = null;
          } else {
            var tmp$ret$57;
            $l$block_16: {
              // Inline function 'kotlin.text.any' call
              var inductionVariable_0 = 0;
              while (inductionVariable_0 < charSequenceLength(tmp10_safe_receiver)) {
                var element_17 = charSequenceGet(tmp10_safe_receiver, inductionVariable_0);
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                if (isLetter(element_17)) {
                  tmp$ret$57 = true;
                  break $l$block_16;
                }
              }
              tmp$ret$57 = false;
            }
            tmp_45 = tmp$ret$57;
          }
          if (tmp_45 === true) {
            tmp_44 = !(before == null);
          } else {
            tmp_44 = false;
          }
          if (tmp_44) {
            // Inline function 'kotlin.text.isEmpty' call
            var this_6 = before.vn_1;
            tmp_43 = charSequenceLength(this_6) === 0;
          } else {
            tmp_43 = false;
          }
          if (tmp_43) {
            tmp_42 = before.yn_1.equals(State_HAVE_getInstance());
          } else {
            tmp_42 = false;
          }
          if (tmp_42) {
            tmp_41 = runningOut(this, marks, i + len | 0);
          } else {
            tmp_41 = false;
          }
          if (tmp_41) {
            before.vn_1 = amount.ll_1;
            amount = null;
          }
          var two = german ? twoFoods(this, match) : null;
          if (!(two == null)) {
            var tmp_46 = nameOf(this, two.x9_1, german, region);
            var tmp11_safe_receiver = amount;
            var tmp12_elvis_lhs = tmp11_safe_receiver == null ? null : tmp11_safe_receiver.ll_1;
            var tmp_47 = tmp12_elvis_lhs == null ? '' : tmp12_elvis_lhs;
            var tmp_48 = i;
            var tmp_49 = i + len | 0;
            var tmp13_elvis_lhs = negated;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_18 = new Found(two.x9_1, tmp_46, tmp_47, tmp_48, tmp_49, tmp13_elvis_lhs == null ? State_HAVE_getInstance() : tmp13_elvis_lhs);
            found.g(element_18);
            var tmp_50 = nameOf(this, two.y9_1, german, region);
            var tmp_51 = i;
            var tmp_52 = i + len | 0;
            var tmp14_elvis_lhs = negated;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_19 = new Found(two.y9_1, tmp_50, '', tmp_51, tmp_52, tmp14_elvis_lhs == null ? State_HAVE_getInstance() : tmp14_elvis_lhs);
            found.g(element_19);
            amount = null;
            i = i + len | 0;
            continue $l$loop_2;
          }
          var tmp_53 = nameOf(this, match, german, region);
          var tmp15_safe_receiver = amount;
          var tmp16_elvis_lhs = tmp15_safe_receiver == null ? null : tmp15_safe_receiver.ll_1;
          var tmp_54 = tmp16_elvis_lhs == null ? '' : tmp16_elvis_lhs;
          var tmp_55 = i;
          var tmp_56 = i + len | 0;
          var tmp17_elvis_lhs = negated;
          // Inline function 'kotlin.collections.plusAssign' call
          var element_20 = new Found(match, tmp_53, tmp_54, tmp_55, tmp_56, tmp17_elvis_lhs == null ? State_HAVE_getInstance() : tmp17_elvis_lhs);
          found.g(element_20);
          amount = null;
          i = i + len | 0;
          continue $l$loop_2;
        }

        var a = amount;
        var tmp_57;
        var tmp_58;
        var tmp_59;
        var tmp_60;
        var tmp_61;
        if (!(a == null) && negated == null) {
          var tmp0_4 = a.ll_1;
          var tmp$ret$63;
          $l$block_17: {
            // Inline function 'kotlin.text.any' call
            var inductionVariable_1 = 0;
            while (inductionVariable_1 < charSequenceLength(tmp0_4)) {
              var element_21 = charSequenceGet(tmp0_4, inductionVariable_1);
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              if (isLetter(element_21)) {
                tmp$ret$63 = true;
                break $l$block_17;
              }
            }
            tmp$ret$63 = false;
          }
          tmp_61 = tmp$ret$63;
        } else {
          tmp_61 = false;
        }

        if (tmp_61) {
          tmp_60 = !FoodLexicon_getInstance().il(m.kl_1, german);
        } else {
          tmp_60 = false;
        }

        if (tmp_60) {
          tmp_59 = m.kl_1.length >= 4;
        } else {
          tmp_59 = false;
        }

        if (tmp_59) {
          tmp_58 = FoodLexicon_getInstance().cl(m.kl_1) == null;
        } else {
          tmp_58 = false;
        }

        if (tmp_58) {
          var tmp0_5 = FoodLexicon_getInstance().dl(m.kl_1, 1, true);
          var tmp$ret$64;
          $l$block_19: {
            // Inline function 'kotlin.collections.none' call
            var tmp_62;
            if (isInterface(tmp0_5, Collection)) {
              tmp_62 = tmp0_5.s();
            } else {
              tmp_62 = false;
            }
            if (tmp_62) {
              tmp$ret$64 = true;
              break $l$block_19;
            }
            var _iterator__ex2g4s_18 = tmp0_5.i();
            while (_iterator__ex2g4s_18.j()) {
              var element_22 = _iterator__ex2g4s_18.k();
              if (element_22.ti_1 >= 0.7) {
                tmp$ret$64 = false;
                break $l$block_19;
              }
            }
            tmp$ret$64 = true;
          }
          tmp_57 = tmp$ret$64;
        } else {
          tmp_57 = false;
        }

        if (tmp_57) {
          // Inline function 'kotlin.text.replaceFirstChar' call
          var this_7 = m.kl_1;
          var tmp_63;
          // Inline function 'kotlin.text.isNotEmpty' call
          if (charSequenceLength(this_7) > 0) {
            // Inline function 'kotlin.text.uppercase' call
            var this_8 = charCodeAt(this_7, 0);
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$70 = toString(this_8).toUpperCase();
            tmp_63 = toString_1(tmp$ret$70) + substring_0(this_7, 1);
          } else {
            tmp_63 = this_7;
          }
          var tmp$ret$71 = tmp_63;
          // Inline function 'kotlin.collections.plusAssign' call
          var element_23 = new Found(null, tmp$ret$71, a.ll_1, i, i + 1 | 0, State_HAVE_getInstance());
          found.g(element_23);
          amount = null;
        }

        break;
      case 8:
      case 10:
      case 11:
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    i = i + 1 | 0;
  }
  var out = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_19 = found.i();
  while (_iterator__ex2g4s_19.j()) {
    var f = _iterator__ex2g4s_19.k();
    var tmp_64 = new Ingredient(f.un_1, f.vn_1);
    var tmp18_safe_receiver = f.tn_1;
    var tmp19_elvis_lhs = tmp18_safe_receiver == null ? null : tmp18_safe_receiver.ti_1;
    var h = new Heard(tmp_64, tmp19_elvis_lhs == null ? 0.86 : tmp19_elvis_lhs, f.yn_1);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$74 = f.un_1.toLowerCase();
    var old = out.t1(tmp$ret$74);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp2_0 = f.un_1.toLowerCase();
    var tmp_65;
    var tmp_66;
    var tmp_67;
    if (!(old == null)) {
      // Inline function 'kotlin.text.isEmpty' call
      var this_9 = h.ml_1.ao_1;
      tmp_67 = charSequenceLength(this_9) === 0;
    } else {
      tmp_67 = false;
    }
    if (tmp_67) {
      tmp_66 = h.pl();
    } else {
      tmp_66 = false;
    }
    if (tmp_66) {
      tmp_65 = h.rl(h.ml_1.wo(VOID, old.ml_1.ao_1));
    } else {
      tmp_65 = h;
    }
    // Inline function 'kotlin.collections.set' call
    var value = tmp_65;
    out.v3(tmp2_0, value);
  }
  return toList_0(out.v1());
};
protoOf(FoodListener).xo = function (said, german, region, guess, $super) {
  region = region === VOID ? RecipeBook_getInstance().sj_1 : region;
  guess = guess === VOID ? false : guess;
  return $super === VOID ? this.vo(said, german, region, guess) : $super.vo.call(this, said, german, region, guess);
};
protoOf(FoodListener).yo = function (sentence, german, region) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.xo(sentence, german, region);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.nl_1 >= 0.86) {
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
    if (element_0.pl()) {
      destination_0.g(element_0);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
  var _iterator__ex2g4s_1 = destination_0.i();
  while (_iterator__ex2g4s_1.j()) {
    var item = _iterator__ex2g4s_1.k();
    var tmp$ret$6 = item.ml_1;
    destination_1.g(tmp$ret$6);
  }
  var tmp = destination_1;
  var tmp_0 = sort$names(sure, State_GONE_getInstance());
  var tmp_1 = sort$names(sure, State_BUY_getInstance());
  var tmp_2 = toBuy(this, sure);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_2 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_2 = sure.i();
  while (_iterator__ex2g4s_2.j()) {
    var element_1 = _iterator__ex2g4s_2.k();
    if (element_1.ol_1.equals(State_USED_getInstance())) {
      destination_2.g(element_1);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_2, 10));
  var _iterator__ex2g4s_3 = destination_2.i();
  while (_iterator__ex2g4s_3.j()) {
    var item_0 = _iterator__ex2g4s_3.k();
    var tmp$ret$12 = item_0.ml_1;
    destination_3.g(tmp$ret$12);
  }
  return new Reading(tmp, tmp_0, tmp_1, tmp_2, destination_3);
};
protoOf(FoodListener).zo = function (sentence, german, region) {
  var tmp0 = this.io(sentence, german);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.s();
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
      if (element.jl_1.equals(Kind_BUY_getInstance()) || element.jl_1.equals(Kind_GONE_getInstance()) || element.jl_1.equals(Kind_NEGATION_getInstance())) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  var buys = tmp$ret$0;
  var tmp_0;
  if (buys) {
    tmp_0 = sentence;
  } else {
    var tmp_1 = german ? 'Ich brauche ' : 'I need ';
    // Inline function 'kotlin.text.replace' call
    tmp_0 = tmp_1 + Regex_init_$Create$_0('[.;](?=\\s|$)').z7(sentence, ',');
  }
  var t = tmp_0;
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = this.xo(t, german, region);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = tmp0_0.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    if (element_0.nl_1 >= 0.86) {
      destination.g(element_0);
    }
  }
  var sure = forShopping$wanted(destination);
  var unsure = forShopping$wanted(this.ap(t, german, region));
  var tmp_2;
  // Inline function 'kotlin.text.trimEnd' call
  var tmp$ret$6 = toString_1(trimEnd_0(isCharSequence(sentence) ? sentence : THROW_CCE()));
  if (endsWith(tmp$ret$6, '?')) {
    tmp_2 = emptyList();
  } else {
    // Inline function 'kotlin.text.split' call
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.zl_1.h8(sentence, 0);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item = _iterator__ex2g4s_1.k();
      // Inline function 'kotlin.text.replace' call
      var tmp0_1 = FoodListener_getInstance().am_1.z7(item, ' ');
      // Inline function 'kotlin.text.replace' call
      var tmp$ret$9 = Regex_init_$Create$_0('\\s+').z7(tmp0_1, ' ');
      var tmp$ret$10 = trim(tmp$ret$9, charArrayOf([_Char___init__impl__6a9atx(32), _Char___init__impl__6a9atx(33)]));
      destination_0.g(tmp$ret$10);
    }
    tmp_2 = destination_0;
  }
  var parts = tmp_2;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_2 = parts.i();
  while (_iterator__ex2g4s_2.j()) {
    var element_1 = _iterator__ex2g4s_2.k();
    var words = split(element_1, charArrayOf([_Char___init__impl__6a9atx(32)]));
    var tmp_3;
    var tmp_4;
    var tmp_5;
    var tmp_6;
    var containsArg = element_1.length;
    if (3 <= containsArg ? containsArg <= 40 : false) {
      tmp_6 = words.l() <= 3;
    } else {
      tmp_6 = false;
    }
    if (tmp_6) {
      var tmp0_2 = FoodLexicon_getInstance().hl(element_1);
      var tmp$ret$13;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_7;
        if (isInterface(tmp0_2, Collection)) {
          tmp_7 = tmp0_2.s();
        } else {
          tmp_7 = false;
        }
        if (tmp_7) {
          tmp$ret$13 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_3 = tmp0_2.i();
        while (_iterator__ex2g4s_3.j()) {
          var element_2 = _iterator__ex2g4s_3.k();
          if (element_2.length > 3) {
            tmp$ret$13 = true;
            break $l$block_2;
          }
        }
        tmp$ret$13 = false;
      }
      tmp_5 = tmp$ret$13;
    } else {
      tmp_5 = false;
    }
    if (tmp_5) {
      var tmp_8;
      if (sure.s() && unsure.s()) {
        tmp_8 = buys;
      } else {
        var tmp_9;
        if (!german) {
          tmp_9 = true;
        } else {
          var tmp$ret$15;
          $l$block_4: {
            // Inline function 'kotlin.collections.any' call
            var tmp_10;
            if (isInterface(words, Collection)) {
              tmp_10 = words.s();
            } else {
              tmp_10 = false;
            }
            if (tmp_10) {
              tmp$ret$15 = false;
              break $l$block_4;
            }
            var _iterator__ex2g4s_4 = words.i();
            while (_iterator__ex2g4s_4.j()) {
              var element_3 = _iterator__ex2g4s_4.k();
              var tmp0_safe_receiver = firstOrNull_0(element_3);
              var tmp_11;
              var tmp_12 = tmp0_safe_receiver;
              if ((tmp_12 == null ? null : new Char(tmp_12)) == null) {
                tmp_11 = null;
              } else {
                tmp_11 = isUpperCase(tmp0_safe_receiver);
              }
              if (tmp_11 === true) {
                tmp$ret$15 = true;
                break $l$block_4;
              }
            }
            tmp$ret$15 = false;
          }
          tmp_9 = tmp$ret$15;
        }
        tmp_8 = tmp_9;
      }
      tmp_4 = tmp_8;
    } else {
      tmp_4 = false;
    }
    if (tmp_4) {
      tmp_3 = FoodListener_getInstance().vo((german ? 'Ich brauche ' : 'I need ') + element_1, german, region, true).s();
    } else {
      tmp_3 = false;
    }
    if (tmp_3) {
      destination_1.g(element_1);
    }
  }
  var other = destination_1;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(other, 10));
  var _iterator__ex2g4s_5 = other.i();
  while (_iterator__ex2g4s_5.j()) {
    var item_0 = _iterator__ex2g4s_5.k();
    // Inline function 'kotlin.text.replaceFirstChar' call
    var tmp_13;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(item_0) > 0) {
      // Inline function 'kotlin.text.uppercase' call
      var this_1 = charCodeAt(item_0, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$24 = toString(this_1).toUpperCase();
      tmp_13 = toString_1(tmp$ret$24) + substring_0(item_0, 1);
    } else {
      tmp_13 = item_0;
    }
    var tmp$ret$25 = tmp_13;
    var tmp$ret$26 = new Ingredient(tmp$ret$25);
    destination_2.g(tmp$ret$26);
  }
  return to(sure, take(plus(unsure, destination_2), 4));
};
protoOf(FoodListener).bp = function (name, german, region) {
  var tmp0_safe_receiver = FoodLexicon_getInstance().al(Lang_getInstance().of(name));
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (tmp0_safe_receiver.ti_1 >= 0.95) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_elvis_lhs = tmp;
  var tmp_1;
  if (tmp1_elvis_lhs == null) {
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_0 = toString_1(trim_0(isCharSequence(name) ? name : THROW_CCE()));
    var tmp_2;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_0) > 0) {
      // Inline function 'kotlin.text.uppercase' call
      var this_1 = charCodeAt(this_0, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$7 = toString(this_1).toUpperCase();
      tmp_2 = toString_1(tmp$ret$7) + substring_0(this_0, 1);
    } else {
      tmp_2 = this_0;
    }
    return tmp_2;
  } else {
    tmp_1 = tmp1_elvis_lhs;
  }
  var m = tmp_1;
  var tmp_3;
  if (german) {
    // Inline function 'kotlin.text.isEmpty' call
    var this_2 = m.ri_1.ig_1;
    tmp_3 = charSequenceLength(this_2) === 0;
  } else {
    tmp_3 = false;
  }
  if (tmp_3) {
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_3 = toString_1(trim_0(isCharSequence(name) ? name : THROW_CCE()));
    var tmp_4;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_3) > 0) {
      // Inline function 'kotlin.text.uppercase' call
      var this_4 = charCodeAt(this_3, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$15 = toString(this_4).toUpperCase();
      tmp_4 = toString_1(tmp$ret$15) + substring_0(this_3, 1);
    } else {
      tmp_4 = this_3;
    }
    return tmp_4;
  }
  return m.ri_1.pi(german, region);
};
protoOf(FoodListener).ap = function (sentence, german, region) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.xo(sentence, german, region);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.nl_1 >= 0.86) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$5 = item.ml_1.zn_1.toLowerCase();
    destination_0.g(tmp$ret$5);
  }
  var sure = toSet_0(destination_0);
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = this.vo(sentence, german, region, true);
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = tmp0_0.i();
  while (_iterator__ex2g4s_1.j()) {
    var element_0 = _iterator__ex2g4s_1.k();
    var tmp;
    if (!element_0.ol_1.equals(State_TALK_getInstance())) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$9 = element_0.ml_1.zn_1.toLowerCase();
      tmp = !sure.n(tmp$ret$9);
    } else {
      tmp = false;
    }
    if (tmp) {
      destination_1.g(element_0);
    }
  }
  return take(destination_1, 3);
};
var FoodListener_instance;
function FoodListener_getInstance() {
  if (FoodListener_instance == null)
    new FoodListener();
  return FoodListener_instance;
}
function Due(item, left, guess, life) {
  this.cp_1 = item;
  this.dp_1 = left;
  this.ep_1 = guess;
  this.fp_1 = life;
}
protoOf(Due).toString = function () {
  return 'Due(item=' + this.cp_1.toString() + ', left=' + this.dp_1.toString() + ', guess=' + this.ep_1 + ', life=' + this.fp_1 + ')';
};
protoOf(Due).hashCode = function () {
  var result = this.cp_1.hashCode();
  result = imul_0(result, 31) + this.dp_1.hashCode() | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.ep_1) | 0;
  result = imul_0(result, 31) + this.fp_1 | 0;
  return result;
};
protoOf(Due).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Due))
    return false;
  if (!this.cp_1.equals(other.cp_1))
    return false;
  if (!equalsLong(this.dp_1, other.dp_1))
    return false;
  if (!(this.ep_1 === other.ep_1))
    return false;
  if (!(this.fp_1 === other.fp_1))
    return false;
  return true;
};
function known($this, name) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = $this.ip_1;
  var value = this_0.t1(name);
  var tmp;
  if (value == null) {
    var tmp0_elvis_lhs = guess(Freshness_getInstance(), name);
    var answer = tmp0_elvis_lhs == null ? 2147483647 : tmp0_elvis_lhs;
    this_0.v3(name, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  return tmp;
}
function guess($this, anyLanguage) {
  var name = Lang_getInstance().of(anyLanguage);
  var tmp;
  if (equals(Companion_getInstance_15().hi(name), FoodKind_FROZEN_getInstance()) || equals(Companion_getInstance_15().hi(name), FoodKind_CANNED_getInstance())) {
    tmp = true;
  } else {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = name.toLowerCase();
    tmp = $this.lp_1.u7(tmp$ret$1);
  }
  if (tmp)
    return null;
  var tmp0_safe_receiver = Pantry_getInstance().op(name);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bi_1;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    var tmp2_safe_receiver = FoodLexicon_getInstance().gl(name);
    var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.ri_1;
    tmp_0 = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.ig_1;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var tmp4_elvis_lhs = tmp_0;
  var food = tmp4_elvis_lhs == null ? name : tmp4_elvis_lhs;
  var _iterator__ex2g4s = listOf_0([name, food]).i();
  while (_iterator__ex2g4s.j()) {
    var n = _iterator__ex2g4s.k();
    var tmp0 = $this.mp_1;
    var tmp$ret$5;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_0 = tmp0.i();
      while (_iterator__ex2g4s_0.j()) {
        var element = _iterator__ex2g4s_0.k();
        var w = element.z9();
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$3 = n.toLowerCase();
        if (w.u7(tmp$ret$3)) {
          tmp$ret$5 = element;
          break $l$block;
        }
      }
      tmp$ret$5 = null;
    }
    var tmp5_safe_receiver = tmp$ret$5;
    if (tmp5_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp5_safe_receiver.y9_1;
    }
  }
  var tmp6_safe_receiver = Pantry_getInstance().go(name);
  return $this.np_1.t1(tmp6_safe_receiver == null ? null : tmp6_safe_receiver.ii_1);
}
function Freshness$useSoon$lambda(it) {
  return coerceAtLeast(it.dp_1, new Long(-1, -1));
}
function Freshness$useSoon$lambda_0(it) {
  return it.fp_1;
}
function Freshness$useSoon$lambda_1(it) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  return it.cp_1.zn_1.toLowerCase();
}
function Freshness() {
  Freshness_instance = this;
  this.gp_1 = new Long(3, 0);
  this.hp_1 = new Long(2, 0);
  this.ip_1 = HashMap_init_$Create$();
  this.jp_1 = 2147483647;
  this.kp_1 = 5;
  this.lp_1 = Regex_init_$Create$_0('tiefgek|gefroren|frozen|getrocknet|dried|trocken|d\xF6rr|pulver|powder|dose\\b|\\bglas\\b|konserve|canned|kondens|uht|\\bh-milch|pelati|passata|eingelegt|pickled|saft\\b|juice|sirup|sauce|mark\\b|chips|\xF6l\\b|\\boil\\b|essig|vinegar|suppe|soup|bouillon|br\xFChe|kn\xE4cke|zwieback|cracker|paniermehl|n\xFCsse|samen|gew\xFCrz');
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0([to('drink\\b|kokosmilch|coconut milk|schokolade|chocolate', null), to('hackfleisch|gehacktes|mince|ground beef|tatar\\b', 1), to('r\xE4ucher|ger\xE4uchert|smoked|salami|rohschinken|speck|bacon|b\xFCndnerfleisch|landj\xE4ger|chorizo|prosciutto', 14), to('aufschnitt|schinken|\\bham\\b|lyoner|cervelat|wurst|w\xFCrst|sausage', 5), to('salzkartoffel|kartoffel|potato|zwiebel(?!gr\xFCn)|onion|schalotte|shallot|knoblauch|garlic|k\xFCrbis|pumpkin|squash', 30), to('r\xFCebli|karotte|carrot|randen|rote bete|beetroot|sellerieknolle|knollensellerie|kabis|kohl(?!rabi)|cabbage|pastinak|parsnip|steckr\xFCbe|topinambur|rettich', 21), to('blumenkohl|cauliflower|kohlrabi|lauch|leek|stangensellerie|celery|rosenkohl|sprouts', 9), to('salat|lettuce|rucola|rocket|n\xFCssli|feldsalat|spinat|spinach|mangold|chard|kresse|cress|petersilie|parsley|basilikum|basil|koriander|cilantro|schnittlauch|chives|dill|minze|\\bmint\\b', 4), to('pilz|champignon|mushroom|pfifferling|eierschw\xE4mm|austernpilz', 5), to('erdbeer|himbeer|brombeer|strawberr|raspberr|blackberr', 3), to('heidelbeer|blueberr|johannisbeer|stachelbeer|kirsche|cherr|traube|grape', 7), to('avocado|banane|banana|pfirsich|peach|nektarine|nectarine|aprikose|apricot|zwetschge|pflaume|plum|feige|\\bfig', 5), to('apfel|\xE4pfel|apple|zitrone|lemon|limette|lime|orange|mandarine|clementine|grapefruit|ingwer|ginger', 28), to('birne|pear|kiwi|mango|ananas|pineapple|melone|melon|papaya|granatapfel', 7), to('gipfel|croissant|br\xF6tchen|semmel|weggli|bun\\b|roll\\b|baguette', 2), to('toast', 7), to('brot|bread|zopf', 4), to('joghurt|jogurt|yogurt|skyr|sauerrahm|sour cream|cr\xE8me fra\xEEche|quark|h\xFCttenk\xE4se|cottage', 14), to('mozzarella|burrata|ricotta|mascarpone|frischk\xE4se|cream cheese|brie|camembert', 12), to('milch|\\bmilk|rahm|sahne|\\bcream\\b', 7), to('parmesan|sbrinz|gruy\xE8re|greyerzer|emmentaler|appenzeller|bergk\xE4se|k\xE4se|cheese', 30), to('\\bei\\b|eier|\\beggs?\\b', 21), to('butter|margarine', 40), to('tofu|tempeh|seitan|hummus', 14), to('frische pasta|fresh pasta|ravioli|tortellini|gnocchi|teig\\b|dough', 14)]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var w = item.z9();
    var d = item.aa();
    var tmp$ret$0 = to(Regex_init_$Create$_0(w), d);
    destination.g(tmp$ret$0);
  }
  tmp.mp_1 = destination;
  this.np_1 = mapOf([to('Fleisch frisch', 3), to('Gefl\xFCgel', 2), to('Fisch & Meeresfr\xFCchte frisch', 1), to('Wurst & Aufschnitt', 5), to('Gem\xFCse', 7), to('Obst', 7), to('Milch, K\xE4se & Eier', 14), to('Pflanzliche Alternativen', 14), to('Teige & K\xFChlregal', 14)]);
}
protoOf(Freshness).pp = function (item, today) {
  var tmp0_safe_receiver = Amounts_getInstance().tp(item.qp(), today);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var tmp;
    if (compare(tmp0_safe_receiver, new Long(3, 0)) <= 0) {
      var tmp0_elvis_lhs = Freshness_getInstance().ip_1.t1(item.zn_1);
      tmp = new Due(item, tmp0_safe_receiver, false, tmp0_elvis_lhs == null ? 5 : tmp0_elvis_lhs);
    } else {
      tmp = null;
    }
    return tmp;
  }
  if (item.do_1 === '9999-12-31')
    return null;
  var tmp_0;
  // Inline function 'kotlin.text.isNotEmpty' call
  var this_0 = item.fo_1;
  if (charSequenceLength(this_0) > 0) {
    var tmp1_elvis_lhs = Amounts_getInstance().tp(item.fo_1, today);
    tmp_0 = compare(tmp1_elvis_lhs == null ? new Long(0, 0) : tmp1_elvis_lhs, new Long(0, 0)) > 0;
  } else {
    tmp_0 = false;
  }
  if (tmp_0)
    return null;
  var tmp2_elvis_lhs = this.up(item);
  var tmp_1;
  if (tmp2_elvis_lhs == null) {
    return null;
  } else {
    tmp_1 = tmp2_elvis_lhs;
  }
  var life = tmp_1;
  // Inline function 'kotlin.runCatching' call
  var tmp_2;
  try {
    // Inline function 'kotlin.Companion.success' call
    var value = Companion_instance_12.yc(item.eo_1);
    tmp_2 = _Result___init__impl__xyqfz8(value);
  } catch ($p) {
    var tmp_3;
    if ($p instanceof Error) {
      var e = $p;
      // Inline function 'kotlin.Companion.failure' call
      tmp_3 = _Result___init__impl__xyqfz8(createFailure(e));
    } else {
      throw $p;
    }
    tmp_2 = tmp_3;
  }
  // Inline function 'kotlin.Result.getOrNull' call
  var this_1 = tmp_2;
  var tmp_4;
  if (_Result___get_isFailure__impl__jpiriv(this_1)) {
    tmp_4 = null;
  } else {
    var tmp_5 = _Result___get_value__impl__bjfvqg(this_1);
    tmp_4 = (tmp_5 == null ? true : !(tmp_5 == null)) ? tmp_5 : THROW_CCE();
  }
  var tmp3_elvis_lhs = tmp_4;
  var tmp_6;
  if (tmp3_elvis_lhs == null) {
    return null;
  } else {
    tmp_6 = tmp3_elvis_lhs;
  }
  var since = tmp_6;
  var age = DAYS_instance.rd(since, today);
  var left = subtract(numberToLong(life), age);
  var tmp_7;
  var tmp_8;
  var tmp0 = new Long(2, 0);
  // Inline function 'kotlin.comparisons.minOf' call
  var b = fromInt(life);
  var tmp$ret$7 = compare(tmp0, b) <= 0 ? tmp0 : b;
  if (compare(age, tmp$ret$7) >= 0) {
    var tmp0_0 = new Long(3, 0);
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = fromInt(life / 4 | 0);
    var tmp$ret$8 = compare(tmp0_0, b_0) <= 0 ? tmp0_0 : b_0;
    tmp_8 = compare(left, tmp$ret$8) <= 0;
  } else {
    tmp_8 = false;
  }
  if (tmp_8) {
    tmp_7 = new Due(item, left, true, life);
  } else {
    tmp_7 = null;
  }
  return tmp_7;
};
protoOf(Freshness).vp = function (items, today) {
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = items.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp0_safe_receiver = Freshness_getInstance().pp(element, today);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.g(tmp0_safe_receiver);
    }
  }
  var tmp = destination;
  var tmp_0 = Freshness$useSoon$lambda;
  var tmp_1 = Freshness$useSoon$lambda_0;
  return sortedWith(tmp, compareBy([tmp_0, tmp_1, Freshness$useSoon$lambda_1]));
};
protoOf(Freshness).wp = function (items, today, $super) {
  today = today === VOID ? Companion_instance_12.xc() : today;
  return $super === VOID ? this.vp(items, today) : $super.vp.call(this, items, today);
};
protoOf(Freshness).xp = function (item, today) {
  var tmp0_elvis_lhs = this.up(item);
  return today.dd(fromInt(coerceIn((tmp0_elvis_lhs == null ? 4 : tmp0_elvis_lhs) / 4 | 0, 1, 7))).toString();
};
protoOf(Freshness).yp = function (item, today, $super) {
  today = today === VOID ? Companion_instance_12.xc() : today;
  return $super === VOID ? this.xp(item, today) : $super.xp.call(this, item, today);
};
protoOf(Freshness).up = function (item) {
  var place = Companion_getInstance_17().hq(item);
  if (place.equals(Place_FREEZER_getInstance()))
    return null;
  // Inline function 'kotlin.takeIf' call
  var this_0 = known(this, item.zn_1);
  var tmp;
  if (!(this_0 === 2147483647)) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  return tmp;
};
var Freshness_instance;
function Freshness_getInstance() {
  if (Freshness_instance == null)
    new Freshness();
  return Freshness_instance;
}
function get_PLANT() {
  _init_properties_IngredientList_kt__mn8101();
  return PLANT;
}
var PLANT;
function IngredientLine(key, nameCh, nameDe, nameEn, amount, kind, optional, generic) {
  this.iq_1 = key;
  this.jq_1 = nameCh;
  this.kq_1 = nameDe;
  this.lq_1 = nameEn;
  this.mq_1 = amount;
  this.nq_1 = kind;
  this.oq_1 = optional;
  this.pq_1 = generic;
}
protoOf(IngredientLine).qq = function () {
  return this.nq_1 === _Char___init__impl__6a9atx(77) && !this.oq_1 && !this.pq_1;
};
protoOf(IngredientLine).pi = function (german, region) {
  return !german ? Lang_getInstance().qi(this.lq_1) : region.equals(Region_CH_getInstance()) ? this.jq_1 : this.kq_1;
};
protoOf(IngredientLine).rq = function (diet) {
  var tmp;
  if (diet.y1_1 < Diet_VEGETARIAN_getInstance().y1_1) {
    tmp = true;
  } else {
    var tmp0 = listOf_0([this.jq_1, this.kq_1, this.lq_1]);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.s();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (!DietGuard_getInstance().og(element, diet)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    tmp = tmp$ret$0;
  }
  if (tmp)
    return this;
  var tmp0_safe_receiver = get_PLANT().t1(this.iq_1);
  var tmp_1;
  if (tmp0_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_2;
    if (diet.equals(Diet_VEGAN_getInstance()) || this.iq_1 === 'baking') {
      tmp_2 = tmp0_safe_receiver;
    } else {
      tmp_2 = null;
    }
    tmp_1 = tmp_2;
  }
  var tmp1_elvis_lhs = tmp_1;
  var tmp_3;
  if (tmp1_elvis_lhs == null) {
    var tmp_4;
    if (diet.equals(Diet_VEGAN_getInstance())) {
      tmp_4 = new Triple(this.jq_1 + ' (vegan)', this.kq_1 + ' (vegan)', 'vegan ' + this.lq_1);
    } else {
      return this;
    }
    tmp_3 = tmp_4;
  } else {
    tmp_3 = tmp1_elvis_lhs;
  }
  var _destruct__k2r9zo = tmp_3;
  var ch = _destruct__k2r9zo.z9();
  var de = _destruct__k2r9zo.aa();
  var en = _destruct__k2r9zo.nc();
  return this.sq(VOID, ch, de, en);
};
protoOf(IngredientLine).tq = function (german, region, factor) {
  var a = factor === 1.0 ? this.mq_1 : IngredientList_getInstance().uq(this.mq_1, factor);
  if (!german || !region.equals(Region_CH_getInstance()))
    a = IngredientList_getInstance().vq(a);
  return german ? a : Lang_getInstance().qn(IngredientList_getInstance().wq(a));
};
protoOf(IngredientLine).xq = function (german, region, factor, $super) {
  factor = factor === VOID ? 1.0 : factor;
  return $super === VOID ? this.tq(german, region, factor) : $super.tq.call(this, german, region, factor);
};
protoOf(IngredientLine).yq = function (key, nameCh, nameDe, nameEn, amount, kind, optional, generic) {
  return new IngredientLine(key, nameCh, nameDe, nameEn, amount, kind, optional, generic);
};
protoOf(IngredientLine).sq = function (key, nameCh, nameDe, nameEn, amount, kind, optional, generic, $super) {
  key = key === VOID ? this.iq_1 : key;
  nameCh = nameCh === VOID ? this.jq_1 : nameCh;
  nameDe = nameDe === VOID ? this.kq_1 : nameDe;
  nameEn = nameEn === VOID ? this.lq_1 : nameEn;
  amount = amount === VOID ? this.mq_1 : amount;
  kind = kind === VOID ? this.nq_1 : kind;
  optional = optional === VOID ? this.oq_1 : optional;
  generic = generic === VOID ? this.pq_1 : generic;
  return $super === VOID ? this.yq(key, nameCh, nameDe, nameEn, amount, kind, optional, generic) : $super.yq.call(this, key, nameCh, nameDe, nameEn, amount, new Char(kind), optional, generic);
};
protoOf(IngredientLine).toString = function () {
  return 'IngredientLine(key=' + this.iq_1 + ', nameCh=' + this.jq_1 + ', nameDe=' + this.kq_1 + ', nameEn=' + this.lq_1 + ', amount=' + this.mq_1 + ', kind=' + toString(this.nq_1) + ', optional=' + this.oq_1 + ', generic=' + this.pq_1 + ')';
};
protoOf(IngredientLine).hashCode = function () {
  var result = getStringHashCode(this.iq_1);
  result = imul_0(result, 31) + getStringHashCode(this.jq_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.kq_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.lq_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.mq_1) | 0;
  result = imul_0(result, 31) + Char__hashCode_impl_otmys(this.nq_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.oq_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.pq_1) | 0;
  return result;
};
protoOf(IngredientLine).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof IngredientLine))
    return false;
  if (!(this.iq_1 === other.iq_1))
    return false;
  if (!(this.jq_1 === other.jq_1))
    return false;
  if (!(this.kq_1 === other.kq_1))
    return false;
  if (!(this.lq_1 === other.lq_1))
    return false;
  if (!(this.mq_1 === other.mq_1))
    return false;
  if (!(this.nq_1 === other.nq_1))
    return false;
  if (!(this.oq_1 === other.oq_1))
    return false;
  if (!(this.pq_1 === other.pq_1))
    return false;
  return true;
};
var State_HAVE_instance_0;
var State_SHORT_instance;
var State_MISSING_instance;
var State_entriesInitialized_0;
function State_initEntries_0() {
  if (State_entriesInitialized_0)
    return Unit_instance;
  State_entriesInitialized_0 = true;
  State_HAVE_instance_0 = new State_1('HAVE', 0);
  State_SHORT_instance = new State_1('SHORT', 1);
  State_MISSING_instance = new State_1('MISSING', 2);
}
function Stem(parts, mode) {
  this.zq_1 = parts;
  this.ar_1 = mode;
  var tmp = this;
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.zq_1.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp_0 = sum;
    sum = tmp_0 + element.length | 0;
  }
  tmp.br_1 = (sum + this.zq_1.l() | 0) - 1 | 0;
}
function Entry_1(stems, ch, de, en, key, amount, kind, generic, onlyIfListed, alt) {
  this.mk_1 = stems;
  this.nk_1 = ch;
  this.ok_1 = de;
  this.pk_1 = en;
  this.qk_1 = key;
  this.rk_1 = amount;
  this.sk_1 = kind;
  this.tk_1 = generic;
  this.uk_1 = onlyIfListed;
  this.vk_1 = alt;
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.mk_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp0_subject = first_1(item);
    var mode = tmp0_subject === _Char___init__impl__6a9atx(61) ? _Char___init__impl__6a9atx(101) : tmp0_subject === _Char___init__impl__6a9atx(126) ? _Char___init__impl__6a9atx(99) : _Char___init__impl__6a9atx(115);
    var tmp$ret$0 = new Stem(split(trimStart(item, charArrayOf([_Char___init__impl__6a9atx(61), _Char___init__impl__6a9atx(126)])), charArrayOf([_Char___init__impl__6a9atx(32)])), mode);
    destination.g(tmp$ret$0);
  }
  tmp.wk_1 = destination;
}
function _get_BY_LETTER__39sagt($this) {
  var tmp0 = $this.ak_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('BY_LETTER', 1, tmp, IngredientList$_get_BY_LETTER_$ref_fxsdxf(), null);
  return tmp0.q1();
}
function _get_INSIDE__b0a367($this) {
  var tmp0 = $this.bk_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('INSIDE', 1, tmp, IngredientList$_get_INSIDE_$ref_a29ec3(), null);
  return tmp0.q1();
}
function Tok(lower, start, upper) {
  this.cr_1 = lower;
  this.dr_1 = start;
  this.er_1 = upper;
}
function tokens($this, text) {
  var tmp = $this.ck_1.x7(text);
  return toList_1(map(tmp, IngredientList$tokens$lambda));
}
function stemMatches($this, st, tk, i, requireNoun) {
  if ((i + st.zq_1.l() | 0) > tk.l())
    return false;
  var iterator = st.zq_1.i();
  var index = 0;
  while (iterator.j()) {
    var j = index;
    index = index + 1 | 0;
    var part = iterator.k();
    var w = tk.m(i + j | 0).cr_1;
    var last = j === (st.zq_1.l() - 1 | 0);
    var tmp;
    if (!last) {
      tmp = w === part;
    } else {
      var tmp0_subject = st.ar_1;
      tmp = tmp0_subject === _Char___init__impl__6a9atx(101) ? w === part : tmp0_subject === _Char___init__impl__6a9atx(99) ? contains_3(w, part) : startsWith(w, part);
    }
    var ok = tmp;
    if (!ok)
      return false;
    if (last && requireNoun && !tk.m(i + j | 0).er_1)
      return false;
  }
  return true;
}
function scan($this, text, nounsOnly) {
  var tk = tokens($this, text);
  var out = ArrayList_init_$Create$();
  var i = 0;
  $l$loop: while (i < tk.l()) {
    if ($this.dk_1.n(tk.m(i).cr_1)) {
      i = i + 1 | 0;
      continue $l$loop;
    }
    var best = null;
    var bestStem = null;
    var first = first_1(tk.m(i).cr_1);
    // Inline function 'kotlin.collections.orEmpty' call
    var tmp0_elvis_lhs = _get_BY_LETTER__39sagt($this).t1(new Char(first));
    var tmp$ret$0 = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
    var _iterator__ex2g4s = plus(tmp$ret$0, _get_INSIDE__b0a367($this)).i();
    $l$loop_0: while (_iterator__ex2g4s.j()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.k();
      var e = _destruct__k2r9zo.z9();
      var st = _destruct__k2r9zo.aa();
      if (!(bestStem == null) && st.br_1 <= bestStem.br_1)
        continue $l$loop_0;
      if (stemMatches($this, st, tk, i, nounsOnly)) {
        best = e;
        bestStem = st;
      }
    }
    if (!(best == null) && !(bestStem == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = to(best, tk.m(i).dr_1);
      out.g(element);
      i = i + bestStem.zq_1.l() | 0;
    } else {
      i = i + 1 | 0;
    }
  }
  return out;
}
function amountBefore($this, step, pos) {
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = pos - 40 | 0;
  var tmp$ret$0 = Math.max(0, b);
  var tmp0_elvis_lhs = $this.ek_1.v7(substring(step, tmp$ret$0, pos));
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var m = tmp;
  var tmp1_elvis_lhs = toDoubleOrNull(replace_0(m.y8().m(1), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(46)));
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var n = tmp_0;
  return to(n, m.y8().m(2));
}
function fmtQty($this, n, unit) {
  var num = fmtNumber($this, n);
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(unit) === 0) {
    tmp = num;
  } else {
    tmp = num + ' ' + unit;
  }
  return tmp;
}
function fmtNumber($this, v) {
  // Inline function 'kotlin.math.floor' call
  var x = v + 1.0E-9;
  var tmp$ret$0 = Math.floor(x);
  var whole = numberToInt(tmp$ret$0);
  var frac = v - whole;
  var tmp;
  // Inline function 'kotlin.math.abs' call
  if (Math.abs(frac) < 0.13) {
    tmp = '';
  } else {
    if (frac < 0.38) {
      tmp = '\xBC';
    } else {
      if (frac < 0.63) {
        tmp = '\xBD';
      } else {
        if (frac < 0.88) {
          tmp = '\xBE';
        } else {
          return (whole + 1 | 0).toString();
        }
      }
    }
  }
  var fracText = tmp;
  var tmp_0;
  var tmp_1;
  if (whole === 0) {
    // Inline function 'kotlin.text.isEmpty' call
    tmp_1 = charSequenceLength(fracText) === 0;
  } else {
    tmp_1 = false;
  }
  if (tmp_1) {
    tmp_0 = '\xBC';
  } else {
    if (whole === 0) {
      tmp_0 = fracText;
    } else {
      tmp_0 = '' + whole + fracText;
    }
  }
  return tmp_0;
}
function State_1(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Check(line, state, have, missingAmount) {
  this.fr_1 = line;
  this.gr_1 = state;
  this.hr_1 = have;
  this.ir_1 = missingAmount;
}
protoOf(Check).toString = function () {
  return 'Check(line=' + this.fr_1.toString() + ', state=' + this.gr_1.toString() + ', have=' + toString_0(this.hr_1) + ', missingAmount=' + this.ir_1 + ')';
};
protoOf(Check).hashCode = function () {
  var result = this.fr_1.hashCode();
  result = imul_0(result, 31) + this.gr_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.hr_1 == null ? 0 : this.hr_1.hashCode()) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ir_1) | 0;
  return result;
};
protoOf(Check).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Check))
    return false;
  if (!this.fr_1.equals(other.fr_1))
    return false;
  if (!this.gr_1.equals(other.gr_1))
    return false;
  if (!equals(this.hr_1, other.hr_1))
    return false;
  if (!(this.ir_1 === other.ir_1))
    return false;
  return true;
};
function Indexed(item, entryDe, key) {
  this.jr_1 = item;
  this.kr_1 = entryDe;
  this.lr_1 = key;
}
function quantity($this, amount) {
  var tmp0_elvis_lhs = Amounts_getInstance().yc(amount);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    var tmp1_safe_receiver = $this.kk_1.v7(amount);
    var tmp_0;
    if (tmp1_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = Amounts_getInstance().yc(tmp1_safe_receiver.y8().m(1));
    }
    tmp = tmp_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function IngredientList$VOCAB$delegate$lambda() {
  var text = resource('vocab');
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = lines(text);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(element)) {
      tmp = !startsWith(element, '#');
    } else {
      tmp = false;
    }
    if (tmp) {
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
    var names = split(p.m(1), charArrayOf([_Char___init__impl__6a9atx(47)]));
    var k = p.m(5);
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(p.m(0), charArrayOf([_Char___init__impl__6a9atx(44)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_0 = _iterator__ex2g4s_1.k();
      // Inline function 'kotlin.text.trim' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$7 = toString_1(trim_0(isCharSequence(item_0) ? item_0 : THROW_CCE())).toLowerCase();
      destination_1.g(tmp$ret$7);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_2 = destination_1.i();
    while (_iterator__ex2g4s_2.j()) {
      var element_0 = _iterator__ex2g4s_2.k();
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(element_0) > 0) {
        destination_2.g(element_0);
      }
    }
    var tmp_0 = destination_2;
    var tmp_1 = names.m(0);
    // Inline function 'kotlin.collections.getOrElse' call
    var tmp_2;
    if (0 <= 1 ? 1 < names.l() : false) {
      tmp_2 = names.m(1);
    } else {
      tmp_2 = names.m(0);
    }
    var tmp_3 = tmp_2;
    var tmp_4 = p.m(2);
    var tmp_5 = p.m(3);
    var tmp_6 = p.m(4);
    var tmp_7 = first_1(k);
    var tmp_8 = contains_2(k, _Char___init__impl__6a9atx(103));
    var tmp_9 = contains_2(k, _Char___init__impl__6a9atx(33));
    // Inline function 'kotlin.text.ifEmpty' call
    var this_1 = substringAfter(k, _Char___init__impl__6a9atx(64), '');
    var tmp_10;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_1) === 0) {
      tmp_10 = null;
    } else {
      tmp_10 = this_1;
    }
    var tmp$ret$18 = tmp_10;
    var tmp$ret$19 = new Entry_1(tmp_0, tmp_1, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp$ret$18);
    destination_0.g(tmp$ret$19);
  }
  return destination_0;
}
function IngredientList$_get_VOCAB_$ref_apyfs0() {
  return function (p0) {
    return p0.lk();
  };
}
function IngredientList$BY_LETTER$delegate$lambda() {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = IngredientList_getInstance().lk();
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.filter' call
    var tmp0_0 = element.wk_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      if (!(element_0.ar_1 === _Char___init__impl__6a9atx(99))) {
        destination_0.g(element_0);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_1 = destination_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item = _iterator__ex2g4s_1.k();
      var tmp$ret$3 = to(element, item);
      destination_1.g(tmp$ret$3);
    }
    var list = destination_1;
    addAll(destination, list);
  }
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination_2 = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_2 = destination.i();
  while (_iterator__ex2g4s_2.j()) {
    var element_1 = _iterator__ex2g4s_2.k();
    var key = new Char(first_1(element_1.y9_1.zq_1.m(0)));
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination_2.t1(key);
    var tmp;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination_2.v3(key, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var list_0 = tmp;
    list_0.g(element_1);
  }
  return destination_2;
}
function IngredientList$_get_BY_LETTER_$ref_fxsdxf() {
  return function (p0) {
    return _get_BY_LETTER__39sagt(p0);
  };
}
function IngredientList$INSIDE$delegate$lambda() {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = IngredientList_getInstance().lk();
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.filter' call
    var tmp0_0 = element.wk_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      if (element_0.ar_1 === _Char___init__impl__6a9atx(99)) {
        destination_0.g(element_0);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_1 = destination_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item = _iterator__ex2g4s_1.k();
      var tmp$ret$3 = to(element, item);
      destination_1.g(tmp$ret$3);
    }
    var list = destination_1;
    addAll(destination, list);
  }
  return destination;
}
function IngredientList$_get_INSIDE_$ref_a29ec3() {
  return function (p0) {
    return _get_INSIDE__b0a367(p0);
  };
}
function IngredientList$tokens$lambda(it) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = it.q1().toLowerCase();
  return new Tok(tmp$ret$1, it.b8().gb_1, isUpperCase(first_1(it.q1())));
}
function IngredientList$build$Acc(e) {
  this.mr_1 = e;
  this.nr_1 = null;
  this.or_1 = true;
  this.pr_1 = false;
}
function IngredientList$build$lambda($order) {
  return function (it) {
    return indexOf_2($order, it.nq_1);
  };
}
function IngredientList$build$lambda_0(it) {
  return it.oq_1;
}
function IngredientList$scale$lambda($factor) {
  return function (m) {
    var tmp0_elvis_lhs = toDoubleOrNull(replace_0(m.y8().m(1), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(46)));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return m.q1();
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var v = tmp;
    var tmp1_safe_receiver = toDoubleOrNull(m.y8().m(2));
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      if (tmp1_safe_receiver > 0)
        v = v / tmp1_safe_receiver;
    }
    v = v * $factor;
    var unit = m.y8().m(3);
    var tmp_0;
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(unit)) {
      var r = v >= 100 ? roundToInt(v / 10) * 10.0 : v >= 20 ? roundToInt(v / 5) * 5.0 : roundToInt(v * 2) / 2.0;
      // Inline function 'kotlin.let' call
      var it = Amounts_getInstance().qr(r, '');
      tmp_0 = replace_0(it, _Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(44)) + unit;
    } else {
      tmp_0 = fmtNumber(IngredientList_getInstance(), v);
    }
    return tmp_0;
  };
}
function IngredientList$dlToMl$lambda(m) {
  var v = toDouble(replace_0(m.y8().m(1), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(46))) * 100;
  return '' + roundToInt(v) + ' ml';
}
function State_HAVE_getInstance_0() {
  State_initEntries_0();
  return State_HAVE_instance_0;
}
function State_SHORT_getInstance() {
  State_initEntries_0();
  return State_SHORT_instance;
}
function State_MISSING_getInstance() {
  State_initEntries_0();
  return State_MISSING_instance;
}
function IngredientList() {
  IngredientList_instance = this;
  var tmp = this;
  tmp.zj_1 = lazy(IngredientList$VOCAB$delegate$lambda);
  var tmp_0 = this;
  tmp_0.ak_1 = lazy(IngredientList$BY_LETTER$delegate$lambda);
  var tmp_1 = this;
  tmp_1.bk_1 = lazy(IngredientList$INSIDE$delegate$lambda);
  this.ck_1 = Regex_init_$Create$_0("[\\p{L}'\u2019-]+");
  this.dk_1 = setOf_0(['toasten', 'buttern', 'salzen', 'pfeffern', 'zuckern', '\xF6len']);
  this.ek_1 = Regex_init_$Create$_0('(\\d+(?:[.,]\\d+)?)\\s*(kg|g|ml|dl|cl|l|EL|TL|St\xFCck|Dosen?|Bund|Prisen?|Tassen?|Zehen?|Handvoll)?\\s+(?:[a-z\xE4\xF6\xFC\xDF]+\\s+)?$');
  this.fk_1 = Regex_init_$Create$('nach Wunsch|nach Belieben|optional|servieren|reichen|\\boder\\b', RegexOption_IGNORE_CASE_getInstance());
  this.gk_1 = Regex_init_$Create$_0('(\\d+(?:[.,]\\d+)?)(?:/(\\d+))?(?![\\d.,/])(?!\\s*cm)(\\s*(?:kg|g|ml|dl|l)\\b)?');
  this.hk_1 = Regex_init_$Create$_0('(\\d+(?:,\\d+)?)\\s*dl\\b');
  this.ik_1 = listOf_0([to('nach Wunsch', 'to taste'), to('nach Packung', 'as on the pack'), to('einige Zweige', 'a few sprigs'), to('Zehen', 'cloves'), to('Zehe', 'clove'), to('Dosen', 'cans'), to('Dose', 'can'), to('Bund', 'bunch'), to('Prise', 'pinch'), to('St\xFCck', 'piece'), to('Kopf', 'head'), to('Knolle', 'bulb'), to('Stangen', 'stalks'), to('Handvoll', 'handful'), to('Kugeln', 'scoops'), to('Kugel', 'ball'), to('Packung', 'pack'), to('Glas', 'jar'), to('Zweig', 'sprig'), to('Bl\xE4tter', 'sheets'), to('Rolle', 'sheet'), to('Beutel', 'bag'), to('W\xFCrfel', 'cube'), to('Schote', 'pod'), to('Tassen', 'cups'), to('Tasse', 'cup'), to('Kistchen', 'punnet'), to('Scheiben', 'slices'), to('St\xE4ngel', 'stalk'), to('EL', 'tbsp'), to('TL', 'tsp'), to('oder', 'or')]);
  this.jk_1 = setOf_0(['herbs', 'spices', 'nuts', 'fruit', 'baking', 'pickles', 'vegmix', 'flour', 'sugar', 'honey', 'jam', 'chili', 'curry', 'soy', 'berries']);
  this.kk_1 = Regex_init_$Create$_0('\\((\\d+(?:[.,]\\d+)?\\s*(?:g|kg|ml|dl|l))\\)');
}
protoOf(IngredientList).lk = function () {
  var tmp0 = this.zj_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('VOCAB', 1, tmp, IngredientList$_get_VOCAB_$ref_apyfs0(), null);
  return tmp0.q1();
};
protoOf(IngredientList).rr = function (name) {
  var tmp0_safe_receiver = firstOrNull(scan(this, name, false));
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x9_1;
};
protoOf(IngredientList).sr = function (stepsDe, need, optional) {
  var listed = toSet_0(plus(need, optional));
  var found = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s = stepsDe.i();
  while (_iterator__ex2g4s.j()) {
    var step = _iterator__ex2g4s.k();
    var _iterator__ex2g4s_0 = scan(this, step, true).i();
    $l$loop: while (_iterator__ex2g4s_0.j()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_0.k();
      var raw = _destruct__k2r9zo.z9();
      var pos = _destruct__k2r9zo.aa();
      var e = raw;
      if (e.uk_1 && !listed.n(e.qk_1))
        continue $l$loop;
      if (!(e.vk_1 == null) && listed.n(e.vk_1)) {
        var tmp0 = this.lk();
        var tmp$ret$1;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_1 = tmp0.i();
          while (_iterator__ex2g4s_1.j()) {
            var element = _iterator__ex2g4s_1.k();
            if (element.qk_1 === e.vk_1 && !element.tk_1 && element.vk_1 == null) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
          tmp$ret$1 = null;
        }
        var tmp0_elvis_lhs = tmp$ret$1;
        e = tmp0_elvis_lhs == null ? e : tmp0_elvis_lhs;
      }
      // Inline function 'kotlin.collections.getOrPut' call
      var key = e.ok_1;
      var value = found.t1(key);
      var tmp;
      if (value == null) {
        var answer = new IngredientList$build$Acc(e);
        found.v3(key, answer);
        tmp = answer;
      } else {
        tmp = value;
      }
      var acc = tmp;
      var sentence = substringBefore(substring_0(step, pos), _Char___init__impl__6a9atx(46)) + substringAfterLast(substring(step, 0, pos), _Char___init__impl__6a9atx(46));
      if (!this.fk_1.u7(sentence))
        acc.or_1 = false;
      var tmp1_safe_receiver = amountBefore(this, step, pos);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var cur = acc.nr_1;
        acc.nr_1 = cur == null ? tmp1_safe_receiver : cur.y9_1 === tmp1_safe_receiver.y9_1 ? to(cur.x9_1 + tmp1_safe_receiver.x9_1, tmp1_safe_receiver.y9_1) : cur;
      }
    }
  }
  var _iterator__ex2g4s_2 = plus(need, optional).i();
  $l$loop_0: while (_iterator__ex2g4s_2.j()) {
    var key_0 = _iterator__ex2g4s_2.k();
    var tmp0_0 = found.v1();
    var tmp$ret$6;
    $l$block_1: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0_0, Collection)) {
        tmp_0 = tmp0_0.s();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$6 = false;
        break $l$block_1;
      }
      var _iterator__ex2g4s_3 = tmp0_0.i();
      while (_iterator__ex2g4s_3.j()) {
        var element_0 = _iterator__ex2g4s_3.k();
        if (element_0.mr_1.qk_1 === key_0) {
          tmp$ret$6 = true;
          break $l$block_1;
        }
      }
      tmp$ret$6 = false;
    }
    if (tmp$ret$6)
      continue $l$loop_0;
    var tmp0_1 = this.lk();
    var tmp$ret$9;
    $l$block_2: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_4 = tmp0_1.i();
      while (_iterator__ex2g4s_4.j()) {
        var element_1 = _iterator__ex2g4s_4.k();
        if (element_1.qk_1 === key_0 && element_1.tk_1) {
          tmp$ret$9 = element_1;
          break $l$block_2;
        }
      }
      tmp$ret$9 = null;
    }
    var tmp2_elvis_lhs = tmp$ret$9;
    var tmp_1;
    if (tmp2_elvis_lhs == null) {
      var tmp0_2 = this.lk();
      var tmp$ret$11;
      $l$block_3: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_5 = tmp0_2.i();
        while (_iterator__ex2g4s_5.j()) {
          var element_2 = _iterator__ex2g4s_5.k();
          if (element_2.qk_1 === key_0 && !element_2.uk_1 && element_2.vk_1 == null) {
            tmp$ret$11 = element_2;
            break $l$block_3;
          }
        }
        tmp$ret$11 = null;
      }
      tmp_1 = tmp$ret$11;
    } else {
      tmp_1 = tmp2_elvis_lhs;
    }
    var e_0 = tmp_1;
    if (!(e_0 == null)) {
      // Inline function 'kotlin.collections.getOrPut' call
      var key_1 = e_0.ok_1;
      var value_0 = found.t1(key_1);
      var tmp_2;
      if (value_0 == null) {
        var answer_0 = new IngredientList$build$Acc(e_0);
        found.v3(key_1, answer_0);
        tmp_2 = answer_0;
      } else {
        tmp_2 = value_0;
      }
      tmp_2.or_1 = !need.n(key_0);
    }
  }
  // Inline function 'kotlin.collections.filter' call
  var tmp0_3 = found.v1();
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s_6 = tmp0_3.i();
  while (_iterator__ex2g4s_6.j()) {
    var element_3 = _iterator__ex2g4s_6.k();
    if (!element_3.mr_1.tk_1) {
      destination.g(element_3);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_7 = destination.i();
  while (_iterator__ex2g4s_7.j()) {
    var item = _iterator__ex2g4s_7.k();
    var tmp$ret$17 = item.mr_1.qk_1;
    destination_0.g(tmp$ret$17);
  }
  var specificKeys = toSet_0(destination_0);
  // Inline function 'kotlin.collections.filter' call
  var tmp0_4 = found.v1();
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_8 = tmp0_4.i();
  while (_iterator__ex2g4s_8.j()) {
    var element_4 = _iterator__ex2g4s_8.k();
    if (!(element_4.mr_1.tk_1 && specificKeys.n(element_4.mr_1.qk_1))) {
      destination_1.g(element_4);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_1, 10));
  var _iterator__ex2g4s_9 = destination_1.i();
  while (_iterator__ex2g4s_9.j()) {
    var item_0 = _iterator__ex2g4s_9.k();
    var e_1 = item_0.mr_1;
    var opt = need.n(e_1.qk_1) ? false : optional.n(e_1.qk_1) ? true : item_0.or_1;
    var tmp0_safe_receiver = item_0.nr_1;
    var tmp_3;
    if (tmp0_safe_receiver == null) {
      tmp_3 = null;
    } else {
      // Inline function 'kotlin.let' call
      var n = tmp0_safe_receiver.z9();
      var u = tmp0_safe_receiver.aa();
      tmp_3 = fmtQty(IngredientList_getInstance(), n, u);
    }
    var tmp1_elvis_lhs = tmp_3;
    var amount = tmp1_elvis_lhs == null ? e_1.rk_1 : tmp1_elvis_lhs;
    var tmp$ret$25 = new IngredientLine(e_1.qk_1, e_1.nk_1, e_1.ok_1, e_1.pk_1, e_1.sk_1 === _Char___init__impl__6a9atx(66) ? '' : amount, e_1.sk_1, opt, e_1.tk_1);
    destination_2.g(tmp$ret$25);
  }
  var lines = destination_2;
  var order = 'MSB';
  var tmp_4 = IngredientList$build$lambda(order);
  return sortedWith(lines, compareBy([tmp_4, IngredientList$build$lambda_0]));
};
protoOf(IngredientList).uq = function (amount, factor) {
  return this.gk_1.a8(amount, IngredientList$scale$lambda(factor));
};
protoOf(IngredientList).vq = function (amount) {
  return this.hk_1.a8(amount, IngredientList$dlToMl$lambda);
};
protoOf(IngredientList).wq = function (amount) {
  var a = amount;
  var _iterator__ex2g4s = this.ik_1.i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    var de = _destruct__k2r9zo.z9();
    var en = _destruct__k2r9zo.aa();
    var tmp0 = a;
    // Inline function 'kotlin.text.replace' call
    a = Regex_init_$Create$_0('\\b' + de + '\\b').z7(tmp0, en);
  }
  var tmp0_0 = a;
  // Inline function 'kotlin.text.replace' call
  return Regex_init_$Create$_0('(\\d),(\\d)').z7(tmp0_0, '$1.$2');
};
protoOf(IngredientList).tr = function (dishes) {
  var out = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s = dishes.i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    var lines = _destruct__k2r9zo.z9();
    var factor = _destruct__k2r9zo.aa();
    var _iterator__ex2g4s_0 = lines.i();
    $l$loop_0: while (_iterator__ex2g4s_0.j()) {
      var l = _iterator__ex2g4s_0.k();
      if (l.nq_1 === _Char___init__impl__6a9atx(66) || l.oq_1)
        continue $l$loop_0;
      var new_0 = l.sq(VOID, VOID, VOID, VOID, this.vq(this.uq(l.mq_1, factor)));
      var old = out.t1(l.kq_1);
      if (old == null) {
        // Inline function 'kotlin.collections.set' call
        var key = l.kq_1;
        out.v3(key, new_0);
        continue $l$loop_0;
      }
      var a = quantity(this, old.mq_1);
      var b = quantity(this, new_0.mq_1);
      var tmp2 = l.kq_1;
      // Inline function 'kotlin.collections.set' call
      var value = !(a == null) && !(b == null) && a.y9_1 === b.y9_1 ? old.sq(VOID, VOID, VOID, VOID, Amounts_getInstance().qr(a.x9_1 + b.x9_1, a.y9_1)) : a == null && !(b == null) ? new_0 : old;
      out.v3(tmp2, value);
    }
  }
  return toList_0(out.v1());
};
protoOf(IngredientList).ur = function (pantry) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(pantry, 10));
  var _iterator__ex2g4s = pantry.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var shelf = Pantry_getInstance().op(item.zn_1);
    var tmp = IngredientList_getInstance();
    var tmp1_elvis_lhs = shelf == null ? null : shelf.bi_1;
    var e = tmp.rr(tmp1_elvis_lhs == null ? Lang_getInstance().of(item.zn_1) : tmp1_elvis_lhs);
    var tmp_0;
    if ((shelf == null ? null : shelf.fi_1) == null) {
      var tmp_1 = e == null ? null : e.ok_1;
      var tmp4_elvis_lhs = e == null ? null : e.qk_1;
      tmp_0 = new Indexed(item, tmp_1, tmp4_elvis_lhs == null ? RecipeBook_getInstance().vr(item.zn_1) : tmp4_elvis_lhs);
    } else {
      if ((e == null ? null : e.qk_1) == shelf.fi_1) {
        tmp_0 = new Indexed(item, e.ok_1, e.qk_1);
      } else {
        tmp_0 = new Indexed(item, null, RecipeBook_getInstance().vr(item.zn_1));
      }
    }
    var tmp$ret$0 = tmp_0;
    destination.g(tmp$ret$0);
  }
  return destination;
};
protoOf(IngredientList).wr = function (line, p) {
  if (!(p.kr_1 == null) && p.kr_1 === line.kq_1)
    return true;
  if (this.jk_1.n(line.iq_1) && !line.pq_1)
    return false;
  return p.lr_1 === line.iq_1;
};
protoOf(IngredientList).xr = function (lines, pantry, factor) {
  // Inline function 'kotlin.let' call
  var idx = this.ur(pantry);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = lines.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (!(element.nq_1 === _Char___init__impl__6a9atx(66))) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_1 = idx.i();
      while (_iterator__ex2g4s_1.j()) {
        var element_0 = _iterator__ex2g4s_1.k();
        if (IngredientList_getInstance().wr(item, element_0)) {
          tmp$ret$4 = element_0;
          break $l$block;
        }
      }
      tmp$ret$4 = null;
    }
    var tmp0_safe_receiver = tmp$ret$4;
    var item_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.jr_1;
    var tmp;
    if (item_0 == null) {
      tmp = new Check(item, State_MISSING_getInstance(), null, '');
    } else {
      var need = quantity(IngredientList_getInstance(), IngredientList_getInstance().vq(IngredientList_getInstance().uq(item.mq_1, factor)));
      var have = quantity(IngredientList_getInstance(), item_0.ao_1);
      var tmp_0;
      if (!(need == null) && !(have == null) && need.y9_1 === have.y9_1 && have.x9_1 + 1.0E-6 < need.x9_1) {
        tmp_0 = new Check(item, State_SHORT_getInstance(), item_0, Amounts_getInstance().qr(need.x9_1 - have.x9_1, need.y9_1));
      } else {
        tmp_0 = new Check(item, State_HAVE_getInstance_0(), item_0, '');
      }
      tmp = tmp_0;
    }
    var tmp$ret$5 = tmp;
    destination_0.g(tmp$ret$5);
  }
  return destination_0;
};
protoOf(IngredientList).yr = function (lines, pantry, factor, $super) {
  factor = factor === VOID ? 1.0 : factor;
  return $super === VOID ? this.xr(lines, pantry, factor) : $super.xr.call(this, lines, pantry, factor);
};
var IngredientList_instance;
function IngredientList_getInstance() {
  if (IngredientList_instance == null)
    new IngredientList();
  return IngredientList_instance;
}
var properties_initialized_IngredientList_kt_jdqln3;
function _init_properties_IngredientList_kt__mn8101() {
  if (!properties_initialized_IngredientList_kt_jdqln3) {
    properties_initialized_IngredientList_kt_jdqln3 = true;
    PLANT = mapOf([to('mayo', new Triple('Vegane Mayonnaise', 'Vegane Mayonnaise', 'vegan mayonnaise')), to('cheese', new Triple('Veganer K\xE4se', 'Veganer K\xE4se', 'vegan cheese')), to('quark', new Triple('Soja-Quark', 'Sojaquark', 'soy quark')), to('cream', new Triple('Hafer-Rahm', 'Hafersahne', 'oat cream')), to('butter', new Triple('Margarine', 'Margarine', 'margarine')), to('baking', new Triple('Agar-Agar', 'Agar-Agar', 'agar-agar'))]);
  }
}
function stem_0($this, k) {
  var tmp = split(fold_0(Lang_getInstance(), k), charArrayOf([_Char___init__impl__6a9atx(32)]));
  return joinToString_0(tmp, ' ', VOID, VOID, VOID, VOID, Lang$Words$stem$lambda($this));
}
function _init_$add(this$0, word, en) {
  var w = key(Lang_getInstance(), word);
  putIfAbsent(this$0.as_1, w, en);
  putIfAbsent(this$0.bs_1, stem_0(this$0, w), en);
}
function Lang$Words$stem$lambda(this$0) {
  return function (w) {
    var tmp;
    if (w.length < 4) {
      tmp = w;
    } else if (this$0.zr_1.equals(AppLanguage_FR_getInstance())) {
      tmp = trimEnd(w, charArrayOf([_Char___init__impl__6a9atx(115), _Char___init__impl__6a9atx(120)]));
    } else if (this$0.zr_1.equals(AppLanguage_IT_getInstance())) {
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.text.dropLastWhile' call
        var inductionVariable = get_lastIndex_1(w);
        if (0 <= inductionVariable)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + -1 | 0;
            var it = charCodeAt(w, index);
            if (!contains_2('aeio', it)) {
              tmp$ret$1 = substring(w, 0, index + 1 | 0);
              break $l$block;
            }
          }
           while (0 <= inductionVariable);
        tmp$ret$1 = '';
      }
      // Inline function 'kotlin.let' call
      var it_0 = tmp$ret$1;
      tmp = endsWith(it_0, 'ch') || endsWith(it_0, 'gh') ? dropLast(it_0, 1) : it_0;
    } else {
      tmp = removeSuffix(removeSuffix(w, 's'), 'e');
    }
    return tmp;
  };
}
function _get_translated__9e6hyt($this) {
  // Inline function 'kotlin.takeIf' call
  var this_0 = $this.re_1;
  var tmp;
  if (this_0.ks_1) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  return tmp;
}
function lines_0($this, name) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = lines(resource('lang/' + removeSuffix(name, '.txt')));
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(element)) {
      tmp = !startsWith(element, '#');
    } else {
      tmp = false;
    }
    if (tmp) {
      destination.g(element);
    }
  }
  return destination;
}
function words_0($this, s) {
  // Inline function 'kotlin.collections.associate' call
  var this_0 = split(s, charArrayOf([_Char___init__impl__6a9atx(59)]));
  var capacity = coerceAtLeast_0(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(substringBefore(element, _Char___init__impl__6a9atx(61)), substringAfter(element, _Char___init__impl__6a9atx(61)));
    destination.v3(pair.x9_1, pair.y9_1);
  }
  return destination;
}
function finder($this, m) {
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_0 = m.u1();
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = Lang$finder$lambda;
  var tmp$ret$0 = new sam$kotlin_Comparator$0_7(tmp);
  var tmp_0 = sortedWith(this_0, tmp$ret$0);
  return Regex_init_$Create$('(^|[^\\p{L}-])(' + joinToString_0(tmp_0, '|', VOID, VOID, VOID, VOID, Lang$finder$lambda_0) + ')(?![\\p{L}])', RegexOption_IGNORE_CASE_getInstance());
}
function _get_names__dwg6t3($this) {
  var tmp0 = $this.ef_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('names', 1, tmp, Lang$_get_names_$ref_3wztk2(), null);
  return tmp0.q1();
}
function _get_units__ae1r5q($this) {
  var tmp0 = $this.gf_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('units', 1, tmp, Lang$_get_units_$ref_ifjn8l(), null);
  return tmp0.q1();
}
function _get_unitWords__gi4goc($this) {
  var tmp0 = $this.hf_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('unitWords', 1, tmp, Lang$_get_unitWords_$ref_bd2ptn(), null);
  return tmp0.q1();
}
function _get_unitFinder__oxtukf($this) {
  var tmp0 = $this.if_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('unitFinder', 1, tmp, Lang$_get_unitFinder_$ref_ujtltm(), null);
  return tmp0.q1();
}
function Words(l) {
  this.zr_1 = l;
  this.as_1 = HashMap_init_$Create$();
  this.bs_1 = HashMap_init_$Create$();
  this.cs_1 = HashMap_init_$Create$();
  this.ds_1 = HashMap_init_$Create$();
  var col = Lang_getInstance().df_1.u(this.zr_1);
  // Inline function 'kotlin.collections.map' call
  var this_0 = Pantry_getInstance().kj_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = item.ji_1;
    destination.g(tmp$ret$0);
  }
  var shelves = toSet_0(destination);
  var _iterator__ex2g4s_0 = lines_0(Lang_getInstance(), 'words.txt').i();
  while (_iterator__ex2g4s_0.j()) {
    var line = _iterator__ex2g4s_0.k();
    var f = split(line, charArrayOf([_Char___init__impl__6a9atx(124)]));
    if (f.m(0) === this.zr_1.ls()) {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_1 = split(f.m(2), charArrayOf([_Char___init__impl__6a9atx(44)])).i();
      while (_iterator__ex2g4s_1.j()) {
        var element = _iterator__ex2g4s_1.k();
        putIfAbsent(this.as_1, key(Lang_getInstance(), element), f.m(1));
      }
    }
  }
  var _iterator__ex2g4s_2 = lines_0(Lang_getInstance(), 'names.txt').i();
  while (_iterator__ex2g4s_2.j()) {
    var line_0 = _iterator__ex2g4s_2.k();
    var f_0 = split(line_0, charArrayOf([_Char___init__impl__6a9atx(124)]));
    if (!shelves.n(f_0.m(0))) {
      _init_$add(this, f_0.m(col + 1 | 0), f_0.m(0));
    }
  }
  var _iterator__ex2g4s_3 = lines_0(Lang_getInstance(), 'words.txt').i();
  while (_iterator__ex2g4s_3.j()) {
    var line_1 = _iterator__ex2g4s_3.k();
    var f_1 = split(line_1, charArrayOf([_Char___init__impl__6a9atx(124)]));
    if (f_1.m(0) === this.zr_1.ls()) {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_4 = split(f_1.m(2), charArrayOf([_Char___init__impl__6a9atx(44)])).i();
      while (_iterator__ex2g4s_4.j()) {
        var element_0 = _iterator__ex2g4s_4.k();
        _init_$add(this, element_0, f_1.m(1));
      }
    }
  }
  var _iterator__ex2g4s_5 = lines_0(Lang_getInstance(), 'speech.txt').i();
  while (_iterator__ex2g4s_5.j()) {
    var line_2 = _iterator__ex2g4s_5.k();
    var f_2 = split(line_2, charArrayOf([_Char___init__impl__6a9atx(124)]));
    if (f_2.m(0) === this.zr_1.ls()) {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_6 = split(f_2.m(2), charArrayOf([_Char___init__impl__6a9atx(44)])).i();
      while (_iterator__ex2g4s_6.j()) {
        var element_1 = _iterator__ex2g4s_6.k();
        putIfAbsent(this.ds_1, key(Lang_getInstance(), element_1), f_2.m(1));
      }
    }
  }
  var inductionVariable = 1;
  if (inductionVariable <= 1000)
    do {
      var n = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      putIfAbsent(this.ds_1, key(Lang_getInstance(), SpokenNumbers_getInstance().ms(n, this.zr_1)), n.toString());
    }
     while (inductionVariable <= 1000);
  if (this.zr_1.equals(AppLanguage_FR_getInstance())) {
    var inductionVariable_0 = 70;
    if (inductionVariable_0 <= 99)
      do {
        var n_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        putIfAbsent(this.ds_1, key(Lang_getInstance(), SpokenNumbers_getInstance().ns(n_0)), n_0.toString());
      }
       while (inductionVariable_0 <= 99);
  }
  var tmp0 = this.zr_1.y1_1;
  this.ds_1.l4(tmp0 === 5 ? mapOf([to('un', 'a'), to('une', 'a')]) : tmp0 === 6 ? mapOf([to('un', 'a'), to('uno', 'a'), to('una', 'a')]) : mapOf([to('un', 'a'), to('uno', 'a'), to('una', 'a')]));
  if (!this.zr_1.equals(AppLanguage_ES_getInstance())) {
    var _iterator__ex2g4s_7 = FoodLexicon_getInstance().yk().i();
    while (_iterator__ex2g4s_7.j()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_7.k();
      var w = _destruct__k2r9zo.z9();
      var en = _destruct__k2r9zo.aa();
      // Inline function 'kotlin.let' call
      var it = key(Lang_getInstance(), w);
      var tmp;
      // Inline function 'kotlin.collections.contains' call
      // Inline function 'kotlin.collections.containsKey' call
      var this_1 = this.as_1;
      if (!(isInterface(this_1, KtMap) ? this_1 : THROW_CCE()).r1(it)) {
        // Inline function 'kotlin.collections.contains' call
        // Inline function 'kotlin.collections.containsKey' call
        var this_2 = this.ds_1;
        tmp = !(isInterface(this_2, KtMap) ? this_2 : THROW_CCE()).r1(it);
      } else {
        tmp = false;
      }
      if (tmp) {
        putIfAbsent(this.cs_1, it, en);
      }
    }
  }
  var tmp_0 = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = this.as_1.w1();
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_8 = tmp0_0.i();
  while (_iterator__ex2g4s_8.j()) {
    var element_2 = _iterator__ex2g4s_8.k();
    if (!contains_2(element_2.p1(), _Char___init__impl__6a9atx(32)) && element_2.p1().length >= 7) {
      destination_0.g(element_2);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
  var _iterator__ex2g4s_9 = destination_0.i();
  while (_iterator__ex2g4s_9.j()) {
    var item_0 = _iterator__ex2g4s_9.k();
    var tmp$ret$18 = to(fold_0(Lang_getInstance(), item_0.p1()), item_0.q1());
    destination_1.g(tmp$ret$18);
  }
  tmp_0.es_1 = destination_1;
}
protoOf(Words).qi = function (k) {
  var tmp0_elvis_lhs = this.as_1.t1(k);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = stem_0(this, k);
    var tmp_0;
    if (this_0.length >= 3) {
      tmp_0 = this_0;
    } else {
      tmp_0 = null;
    }
    var tmp1_safe_receiver = tmp_0;
    var tmp_1;
    if (tmp1_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = this.bs_1.t1(tmp1_safe_receiver);
    }
    tmp = tmp_1;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(Words).os = function (k) {
  var f = fold_0(Lang_getInstance(), k);
  if (f.length < 7)
    return null;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.es_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (abs_0(element.x9_1.length - f.length | 0) <= 1 && charCodeAt(element.x9_1, 0) === charCodeAt(f, 0) && FoodLexicon_getInstance().el(element.x9_1, f) <= (f.length >= 9 ? 2 : 1)) {
      destination.g(element);
    }
  }
  var tmp$ret$3;
  $l$block_0: {
    // Inline function 'kotlin.collections.minByOrNull' call
    var iterator = destination.i();
    if (!iterator.j()) {
      tmp$ret$3 = null;
      break $l$block_0;
    }
    var minElem = iterator.k();
    if (!iterator.j()) {
      tmp$ret$3 = minElem;
      break $l$block_0;
    }
    var it = minElem;
    var minValue = FoodLexicon_getInstance().el(it.x9_1, f);
    do {
      var e = iterator.k();
      var v = FoodLexicon_getInstance().el(e.x9_1, f);
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.j());
    tmp$ret$3 = minElem;
  }
  var tmp0_safe_receiver = tmp$ret$3;
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.y9_1;
};
function book($this, l) {
  var tmp0_elvis_lhs = $this.jf_1.t1(l);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = $this.jf_1;
    var value = this_0.t1(l);
    var tmp_0;
    if (value == null) {
      var answer = new Words(l);
      this_0.v3(l, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    tmp = tmp_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function tokens_0($this, s) {
  var tmp = $this.kf_1.x7(replace(replace(FoodLexicon_getInstance().vj(s), '\u0153', 'oe'), '\xE6', 'ae'));
  var tmp_0 = map(tmp, Lang$tokens$lambda);
  return toList_1(filter(tmp_0, Lang$tokens$lambda_0));
}
function key($this, s) {
  return joinToString_0(tokens_0($this, s), ' ');
}
function fold_0($this, s) {
  return decomposed(s);
}
function translate($this, text, w, guess, rare) {
  var t = tokens_0($this, text);
  var out = StringBuilder_init_$Create$_0();
  var i = 0;
  while (i < t.l()) {
    var hit = null;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = t.l() - i | 0;
    var n = Math.min(6, b);
    $l$loop: while (n > 0) {
      var k = joinToString_0(t.n1(i, i + n | 0), ' ');
      var tmp0_elvis_lhs = w.ds_1.t1(k);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        var tmp_0;
        if (isLetter(first_1(t.m(i)))) {
          var tmp1_elvis_lhs = w.qi(k);
          tmp_0 = tmp1_elvis_lhs == null ? rare && k.length >= 5 ? w.cs_1.t1(k) : null : tmp1_elvis_lhs;
        } else {
          tmp_0 = null;
        }
        tmp = tmp_0;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var tmp2_elvis_lhs = tmp;
      hit = tmp2_elvis_lhs == null ? guess && n === 1 ? w.os(k) : null : tmp2_elvis_lhs;
      if (!(hit == null))
        break $l$loop;
      n = n - 1 | 0;
    }
    var tmp3_elvis_lhs = hit;
    var word = tmp3_elvis_lhs == null ? t.m(i) : tmp3_elvis_lhs;
    var tmp_1;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(out) > 0) {
      tmp_1 = !(word.length === 1 && contains_2('.,;:!?)', charCodeAt(word, 0)));
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      out.w6(_Char___init__impl__6a9atx(32));
    }
    out.v6(word);
    var tmp_2 = i;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_0 = n;
    i = tmp_2 + Math.max(1, b_0) | 0;
  }
  return out.toString();
}
function _get_variants__n5cwl9($this) {
  var tmp0 = $this.mf_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('variants', 1, tmp, Lang$_get_variants_$ref_rhs7nm(), null);
  return tmp0.q1();
}
function foreign($this, name) {
  var k = key($this, name);
  if (k.length < 2)
    return null;
  var tmp0_safe_receiver = _get_variants__n5cwl9($this).t1(k);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  var tmp1_safe_receiver = _get_translated__9e6hyt($this);
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var tmp0_safe_receiver_0 = book(Lang_getInstance(), tmp1_safe_receiver).qi(k);
    var tmp;
    if (tmp0_safe_receiver_0 == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver_0;
    }
  }
  if (FoodLexicon_getInstance().xj(name))
    return null;
  var _iterator__ex2g4s = $this.df_1.i();
  while (_iterator__ex2g4s.j()) {
    var l = _iterator__ex2g4s.k();
    var tmp2_safe_receiver = book($this, l).as_1.t1(k);
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp2_safe_receiver;
    }
  }
  var tmp3_safe_receiver = _get_translated__9e6hyt($this);
  if (tmp3_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var tmp0_safe_receiver_1 = book(Lang_getInstance(), tmp3_safe_receiver).cs_1.t1(k);
    var tmp_0;
    if (tmp0_safe_receiver_1 == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver_1;
    }
  }
  var _iterator__ex2g4s_0 = $this.df_1.i();
  while (_iterator__ex2g4s_0.j()) {
    var l_0 = _iterator__ex2g4s_0.k();
    var tmp4_elvis_lhs = book($this, l_0).qi(k);
    var tmp5_safe_receiver = tmp4_elvis_lhs == null ? book($this, l_0).cs_1.t1(k) : tmp4_elvis_lhs;
    if (tmp5_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp5_safe_receiver;
    }
  }
  return null;
}
function find($this, name) {
  if (name.length < 60) {
    var tmp0_safe_receiver = foreign($this, name);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp0_elvis_lhs = find$clear(FoodLexicon_getInstance().yj(tmp0_safe_receiver), tmp0_safe_receiver);
      return tmp0_elvis_lhs == null ? tmp0_safe_receiver : tmp0_elvis_lhs;
    }
    var tmp1_safe_receiver = FoodLexicon_getInstance().xk(name);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp0_elvis_lhs_0 = find$clear(tmp1_safe_receiver, name);
      return tmp0_elvis_lhs_0 == null ? name : tmp0_elvis_lhs_0;
    }
  }
  var tmp2_safe_receiver = _get_translated__9e6hyt($this);
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    if (!FoodLexicon_getInstance().xj(name))
      return translate(Lang_getInstance(), name, book(Lang_getInstance(), tmp2_safe_receiver), false, false);
  }
  var tmp;
  if (_get_translated__9e6hyt($this) == null && name.length < 40 && !FoodLexicon_getInstance().xj(name)) {
    // Inline function 'kotlin.let' call
    var t = FoodLexicon_getInstance().hl(name);
    var tmp_0;
    var containsArg = t.l();
    if (2 <= containsArg ? containsArg <= 5 : false) {
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_1;
        if (isInterface(t, Collection)) {
          tmp_1 = t.s();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$4 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = t.i();
        while (_iterator__ex2g4s.j()) {
          var element = _iterator__ex2g4s.k();
          if (!(FoodLexicon_getInstance().al(element) == null) || !(FoodLexicon_getInstance().bl(element) == null)) {
            tmp$ret$4 = false;
            break $l$block_0;
          }
        }
        tmp$ret$4 = true;
      }
      tmp_0 = tmp$ret$4;
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  if (tmp) {
    var _iterator__ex2g4s_0 = $this.df_1.i();
    while (_iterator__ex2g4s_0.j()) {
      var l = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.let' call
      var en = translate($this, name, book($this, l), false, false);
      var tmp_2;
      if (!(en === key(Lang_getInstance(), name))) {
        var tmp0 = FoodLexicon_getInstance().hl(en);
        var tmp$ret$8;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var tmp_3;
          if (isInterface(tmp0, Collection)) {
            tmp_3 = tmp0.s();
          } else {
            tmp_3 = false;
          }
          if (tmp_3) {
            tmp$ret$8 = false;
            break $l$block_2;
          }
          var _iterator__ex2g4s_1 = tmp0.i();
          while (_iterator__ex2g4s_1.j()) {
            var element_0 = _iterator__ex2g4s_1.k();
            if (!(FoodLexicon_getInstance().al(element_0) == null)) {
              tmp$ret$8 = true;
              break $l$block_2;
            }
          }
          tmp$ret$8 = false;
        }
        tmp_2 = tmp$ret$8;
      } else {
        tmp_2 = false;
      }
      if (tmp_2)
        return en;
    }
  }
  return name;
}
function sam$kotlin_Comparator$0_7(function_0) {
  this.ps_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_7).a9 = function (a, b) {
  return this.ps_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).h2 = function () {
  return this.ps_1;
};
protoOf(sam$kotlin_Comparator$0_7).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_7).hashCode = function () {
  return hashCode_0(this.h2());
};
function english$change(find, $text, $name, words) {
  return find.a8($text, Lang$english$change$lambda($name, words));
}
function find$clear(german, en) {
  var tmp;
  if (german == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    var tmp_1;
    if (_get_translated__9e6hyt(Lang_getInstance()) == null) {
      tmp_1 = true;
    } else {
      // Inline function 'kotlin.let' call
      var it = foreign(Lang_getInstance(), german);
      tmp_1 = it == null || equals_0(it, en, true);
    }
    if (tmp_1) {
      tmp_0 = german;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function Lang$finder$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.length;
  var tmp$ret$1 = a.length;
  return compareValues(tmp, tmp$ret$1);
}
function Lang$finder$lambda_0(it) {
  return Companion_getInstance_4().q7(it);
}
function Lang$step$lambda(m) {
  return m.q1() + ' (' + imul_0((((imul_0(toInt(m.y8().m(1)), 9) / 5 | 0) + 32 | 0) + 2 | 0) / 5 | 0, 5) + ' \xB0F)';
}
function Lang$names$delegate$lambda() {
  var out = HashMap_init_$Create$();
  var _iterator__ex2g4s = lines_0(Lang_getInstance(), 'names.txt').i();
  while (_iterator__ex2g4s.j()) {
    var l = _iterator__ex2g4s.k();
    var f = split(l, charArrayOf([_Char___init__impl__6a9atx(124)]));
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = f.m(0).toLowerCase();
    putIfAbsent(out, tmp$ret$1, drop(f, 1));
  }
  return out;
}
function Lang$_get_names_$ref_3wztk2() {
  return function (p0) {
    return _get_names__dwg6t3(p0);
  };
}
function Lang$units$delegate$lambda() {
  // Inline function 'kotlin.collections.map' call
  var this_0 = lines_0(Lang_getInstance(), 'units.txt');
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = split(item, charArrayOf([_Char___init__impl__6a9atx(124)]));
    destination.g(tmp$ret$0);
  }
  return destination;
}
function Lang$_get_units_$ref_ifjn8l() {
  return function (p0) {
    return _get_units__ae1r5q(p0);
  };
}
function Lang$unitWords$delegate$lambda() {
  // Inline function 'kotlin.collections.associate' call
  var this_0 = _get_units__ae1r5q(Lang_getInstance());
  var capacity = coerceAtLeast_0(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element.m(0), drop(element, 1));
    destination.v3(pair.x9_1, pair.y9_1);
  }
  return destination;
}
function Lang$_get_unitWords_$ref_bd2ptn() {
  return function (p0) {
    return _get_unitWords__gi4goc(p0);
  };
}
function Lang$unitFinder$delegate$lambda() {
  var tmp = Lang_getInstance();
  // Inline function 'kotlin.collections.mapValues' call
  var this_0 = _get_unitWords__gi4goc(Lang_getInstance());
  // Inline function 'kotlin.collections.mapValuesTo' call
  var destination = LinkedHashMap_init_$Create$_0(mapCapacity(this_0.l()));
  // Inline function 'kotlin.collections.associateByTo' call
  var _iterator__ex2g4s = this_0.w1().i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp_0 = element.p1();
    var tmp$ret$1 = element.p1();
    destination.v3(tmp_0, tmp$ret$1);
  }
  return finder(tmp, destination);
}
function Lang$_get_unitFinder_$ref_ujtltm() {
  return function (p0) {
    return _get_unitFinder__oxtukf(p0);
  };
}
function Lang$amount$lambda($l) {
  return function (m) {
    var tmp = m.y8().m(1);
    var tmp_0 = _get_unitWords__gi4goc(Lang_getInstance());
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = m.y8().m(2).toLowerCase();
    return tmp + getValue(tmp_0, tmp$ret$1).m(Lang_getInstance().df_1.u($l));
  };
}
function Lang$tokens$lambda(it) {
  return it.q1();
}
function Lang$tokens$lambda_0(it) {
  return !(it === '-');
}
function Lang$variants$delegate$lambda() {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  var _iterator__ex2g4s = lines_0(Lang_getInstance(), 'words.txt').i();
  while (_iterator__ex2g4s.j()) {
    var line = _iterator__ex2g4s.k();
    var f = split(line, charArrayOf([_Char___init__impl__6a9atx(124)]));
    if (f.m(0) === 'en') {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_0 = split(f.m(2), charArrayOf([_Char___init__impl__6a9atx(44)])).i();
      while (_iterator__ex2g4s_0.j()) {
        var element = _iterator__ex2g4s_0.k();
        this_0.v3(key(Lang_getInstance(), element), f.m(1));
      }
    }
  }
  return this_0;
}
function Lang$_get_variants_$ref_rhs7nm() {
  return function (p0) {
    return _get_variants__n5cwl9(p0);
  };
}
function Lang$english$change$lambda($name, $words) {
  return function (m) {
    var before = m.y8().m(1);
    var w = m.y8().m(2);
    var tmp;
    var tmp_0;
    if (!$name) {
      var tmp_1 = Lang_getInstance().af_1;
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = w.toLowerCase();
      tmp_0 = tmp_1.n(tmp$ret$1);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      return m.q1();
    }
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$3 = w.toLowerCase();
    var to = getValue($words, tmp$ret$3);
    var tmp_2;
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_3 = w.toLowerCase();
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    if (tmp_3 === to.toLowerCase()) {
      tmp_2 = w;
    } else {
      if (isUpperCase(first_1(w))) {
        // Inline function 'kotlin.text.replaceFirstChar' call
        var tmp_4;
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(to) > 0) {
          // Inline function 'kotlin.text.uppercase' call
          var this_0 = charCodeAt(to, 0);
          // Inline function 'kotlin.js.asDynamic' call
          // Inline function 'kotlin.js.unsafeCast' call
          var tmp$ret$12 = toString(this_0).toUpperCase();
          tmp_4 = toString_1(tmp$ret$12) + substring_0(to, 1);
        } else {
          tmp_4 = to;
        }
        tmp_2 = tmp_4;
      } else {
        tmp_2 = to;
      }
    }
    return before + tmp_2;
  };
}
function Lang() {
  Lang_instance = this;
  this.re_1 = AppLanguage_DE_getInstance();
  this.se_1 = HashMap_init_$Create$();
  this.te_1 = HashMap_init_$Create$();
  this.ue_1 = HashSet_init_$Create$();
  this.ve_1 = Regex_init_$Create$_0('\\{(\\d)\\}');
  this.we_1 = words_0(this, 'favourites=favorites;favourite=favorite;licences=licenses;licence=license;recognise=recognize;recognised=recognized;recognises=recognizes;recognising=recognizing;litre=liter;litres=liters;colour=color;flavour=flavor;tinned=canned;tins=cans;tin=can;minced beef=ground beef;minced pork=ground pork;minced lamb=ground lamb;minced veal=ground veal;minced chicken=ground chicken;minced turkey=ground turkey;minced meat=ground meat;mixed minced meat=mixed ground meat;vegan mince=vegan ground meat;beetroot=beets;rocket salad=arugula;rocket=arugula;spring onions=scallions;spring onion=scallion;chard=Swiss chard;broad beans=fava beans;icing sugar=powdered sugar;wholemeal=whole wheat;biscuits=cookies;swede=rutabaga;plain yogurt=plain yogurt;potato crisps=potato chips;linseed=flaxseed;sweetcorn=corn;prawns=shrimp;king prawns=jumbo shrimp;pointed peppers=sweet pointed peppers');
  this.xe_1 = words_0(this, 'zucchini=courgettes;eggplant=aubergine;cilantro=coriander;shrimp=prawns;canned=tinned;bell peppers=peppers;bell pepper=pepper;rocket salad=rocket;rutabaga=swede;cornstarch=cornflour;fries=chips;yellow zucchini=yellow courgettes;baking soda=bicarbonate of soda;tortilla chips=tortilla chips;chocolate chips=chocolate chips;fava beans=broad beans;cans=tins;can=tin;canned sweetcorn=tinned sweetcorn;sweetcorn=sweetcorn;jerky=jerky;ground almonds=ground almonds');
  this.ye_1 = words_0(this, 'eggplant=eggplant;zucchini=zucchini;bell peppers=capsicums;bell pepper=capsicum;cilantro=coriander;shrimp=prawns;rocket salad=rocket;rutabaga=swede;cornstarch=cornflour;chard=silverbeet;melon=rockmelon;papaya=pawpaw;minced beef=beef mince;minced pork=pork mince;minced lamb=lamb mince;minced veal=veal mince;minced chicken=chicken mince;minced turkey=turkey mince;minced meat=mince;mixed minced meat=mixed mince;beetroot=beetroot;fries=hot chips;kiwis=kiwifruit;kiwi=kiwifruit;ground almonds=almond meal;honeydew melon=honeydew melon;tinned=tinned;canned=tinned;cans=tins;can=tin;baking soda=bicarb soda;pak choi=bok choy');
  var tmp = this;
  // Inline function 'kotlin.collections.mapValues' call
  var this_0 = mapOf([to(AppLanguage_EN_getInstance(), this.we_1), to(AppLanguage_EN_GB_getInstance(), this.xe_1), to(AppLanguage_EN_AU_getInstance(), this.ye_1)]);
  // Inline function 'kotlin.collections.mapValuesTo' call
  var destination = LinkedHashMap_init_$Create$_0(mapCapacity(this_0.l()));
  // Inline function 'kotlin.collections.associateByTo' call
  var _iterator__ex2g4s = this_0.w1().i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp_0 = element.p1();
    // Inline function 'kotlin.collections.component2' call
    var m = element.q1();
    var tmp$ret$2 = to(m, finder(Lang_getInstance(), m));
    destination.v3(tmp_0, tmp$ret$2);
  }
  tmp.ze_1 = destination;
  this.af_1 = setOf_0(['can', 'cans', 'tin', 'tins', 'chips', 'fries', 'rocket', 'pepper']);
  this.bf_1 = HashMap_init_$Create$();
  this.cf_1 = Regex_init_$Create$_0('(\\d{2,3}) ?\xB0C');
  this.df_1 = listOf_0([AppLanguage_FR_getInstance(), AppLanguage_IT_getInstance(), AppLanguage_ES_getInstance()]);
  var tmp_1 = this;
  tmp_1.ef_1 = lazy(Lang$names$delegate$lambda);
  this.ff_1 = mapOf([to(AppLanguage_FR_getInstance(), '%s v\xE9gane'), to(AppLanguage_IT_getInstance(), '%s vegano'), to(AppLanguage_ES_getInstance(), '%s vegano')]);
  var tmp_2 = this;
  tmp_2.gf_1 = lazy(Lang$units$delegate$lambda);
  var tmp_3 = this;
  tmp_3.hf_1 = lazy(Lang$unitWords$delegate$lambda);
  var tmp_4 = this;
  tmp_4.if_1 = lazy(Lang$unitFinder$delegate$lambda);
  this.jf_1 = HashMap_init_$Create$();
  this.kf_1 = Regex_init_$Create$_0("\\d+(?:[.,/]\\d+)*|\\p{L}+'?|[^\\s\\p{L}\\d]");
  this.lf_1 = HashMap_init_$Create$();
  var tmp_5 = this;
  tmp_5.mf_1 = lazy(Lang$variants$delegate$lambda);
  this.nf_1 = HashMap_init_$Create$();
}
protoOf(Lang).qs = function (language) {
  var l = language;
  if (l.equals(this.re_1))
    return Unit_instance;
  this.re_1 = l;
  this.nf_1.j4();
  this.lf_1.j4();
};
protoOf(Lang).rs = function (text, l, name) {
  var tmp0_elvis_lhs = this.ze_1.t1(l);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return text;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var _destruct__k2r9zo = tmp;
  var words = _destruct__k2r9zo.z9();
  var find = _destruct__k2r9zo.aa();
  if (text.length > 60)
    return english$change(find, text, name, words);
  if (this.bf_1.l() > 4000) {
    this.bf_1.j4();
  }
  var tmp0 = this.bf_1;
  // Inline function 'kotlin.collections.getOrPut' call
  var key = l.toString() + name + text;
  var value = tmp0.t1(key);
  var tmp_0;
  if (value == null) {
    var answer = english$change(find, text, name, words);
    tmp0.v3(key, answer);
    tmp_0 = answer;
  } else {
    tmp_0 = value;
  }
  return tmp_0;
};
protoOf(Lang).ss = function (text, l, name, $super) {
  l = l === VOID ? this.re_1 : l;
  name = name === VOID ? false : name;
  return $super === VOID ? this.rs(text, l, name) : $super.rs.call(this, text, l, name);
};
protoOf(Lang).ts = function (en) {
  // Inline function 'kotlin.let' call
  var t = this.ss(en);
  var tmp;
  if (!Lang_getInstance().re_1.equals(AppLanguage_EN_getInstance())) {
    tmp = t;
  } else {
    var tmp_0 = Lang_getInstance().cf_1;
    tmp = tmp_0.a8(t, Lang$step$lambda);
  }
  return tmp;
};
protoOf(Lang).qi = function (en) {
  var tmp0_elvis_lhs = _get_translated__9e6hyt(this);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return this.ss(en, VOID, true);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var l = tmp;
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var k = en.toLowerCase();
  var tmp1_safe_receiver = _get_names__dwg6t3(this).t1(k);
  var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : getOrNull_0(tmp1_safe_receiver, this.df_1.u(l));
  var tmp_0;
  if (tmp2_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_1;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(tmp2_safe_receiver) > 0) {
      tmp_1 = tmp2_safe_receiver;
    } else {
      tmp_1 = null;
    }
    tmp_0 = tmp_1;
  }
  var tmp3_safe_receiver = tmp_0;
  if (tmp3_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp3_safe_receiver;
  }
  if (startsWith(k, 'vegan ')) {
    // Inline function 'kotlin.let' call
    var it = this.qi(removePrefix(k, 'vegan '));
    if (!(it === removePrefix(k, 'vegan ')))
      return replace(getValue(Lang_getInstance().ff_1, l), '%s', it);
  }
  return en;
};
protoOf(Lang).qn = function (en) {
  var tmp0_elvis_lhs = _get_translated__9e6hyt(this);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return this.ss(en, VOID, true);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var l = tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(en) === 0)
    return en;
  var tmp_0 = _get_unitFinder__oxtukf(this);
  var tmp0 = tmp_0.a8(en, Lang$amount$lambda(l));
  // Inline function 'kotlin.text.replace' call
  return Regex_init_$Create$_0('(\\d)\\.(\\d)').z7(tmp0, '$1,$2');
};
protoOf(Lang).jo = function (sentence) {
  var tmp0_elvis_lhs = _get_translated__9e6hyt(this);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return sentence;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var l = tmp;
  var tmp1_safe_receiver = this.lf_1.t1(sentence);
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp1_safe_receiver;
  }
  if (this.lf_1.l() > 300) {
    this.lf_1.j4();
  }
  var en = translate(this, sentence, book(this, l), true, true);
  // Inline function 'kotlin.collections.set' call
  this.lf_1.v3(en, en);
  // Inline function 'kotlin.collections.set' call
  this.lf_1.v3(sentence, en);
  return en;
};
protoOf(Lang).of = function (name) {
  var tmp0_safe_receiver = this.nf_1.t1(name);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  var out = find(this, name);
  if (name.length < 80) {
    if (this.nf_1.l() > 3000) {
      this.nf_1.j4();
    }
    // Inline function 'kotlin.collections.set' call
    this.nf_1.v3(name, out);
  }
  return out;
};
var Lang_instance;
function Lang_getInstance() {
  if (Lang_instance == null)
    new Lang();
  return Lang_instance;
}
function OpenLife() {
  OpenLife_instance = this;
  this.us_1 = '9999-12-31';
  this.vs_1 = Regex_init_$Create$('\\b(offen|offe|angebrochen|aabroche|abroche|ge\xF6ffnet|aufgemacht|ufgmacht|aufgetan|ufta|opened)\\b', RegexOption_IGNORE_CASE_getInstance());
  this.ws_1 = Regex_init_$Create$('\\b(nicht|nid|n\xF6d|noch zu|not)\\b', RegexOption_IGNORE_CASE_getInstance());
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0([to('tiefgek|gefroren|frozen|pulver|powder|kondensmilch|getrocknet|dried|trocken', null), to('senf|mustard|ketchup|sojasauce|soy sauce|essig|vinegar|worcester|tabasco|sambal|sriracha', 180), to('konfi|marmelade|jam|honig|honey|sirup|syrup|miso|currypaste|curry paste', 90), to('mayo|butter|margarine|parmesan|sbrinz|hartk\xE4se|hard cheese', 30), to('essiggurken|gherkin|cornichon|kapern|capers|oliven|olives|kimchi|sauerkraut|dressing', 14), to('gruy\xE8re|greyerzer|appenzeller|emmentaler|bergk\xE4se|gouda|cheddar|raclette|halloumi|feta|reibk\xE4se', 10), to('drink|passata|pelati|tomatenmark|tomato paste|apfelmus|apple sauce|pesto|tomatensauce|kokosmilch|coconut milk', 5), to('joghurt|yogurt|jogurt|skyr|sauerrahm|sour cream|cr\xE8me fra\xEEche|creme fraiche|quark|mascarpone|frischk\xE4se|cream cheese|cottage|h\xFCttenk\xE4se|ricotta', 5), to('saft|juice|bouillon|br\xFChe|broth|stock\\b|tofu|tempeh|seitan|hummus', 4), to('milch|milk|rahm|sahne|cream|mozzarella|burrata', 3), to('aufschnitt|schinken|ham\\b|salami|lachs|salmon|hack|poulet|huhn|chicken|fleisch|meat|fisch|fish|wurst|sausage|cervelat', 3)]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var w = item.z9();
    var d = item.aa();
    var tmp$ret$0 = to(Regex_init_$Create$_0(w), d);
    destination.g(tmp$ret$0);
  }
  tmp.xs_1 = destination;
}
protoOf(OpenLife).ys = function (name) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var t = Lang_getInstance().of(name).toLowerCase();
  var tmp0 = this.xs_1;
  var tmp$ret$3;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var words = element.z9();
      if (words.u7(t)) {
        tmp$ret$3 = element;
        break $l$block;
      }
    }
    tmp$ret$3 = null;
  }
  var tmp0_safe_receiver = tmp$ret$3;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver.y9_1;
  }
  return Companion_getInstance_17().hi(name).equals(Place_FRIDGE_getInstance()) ? 5 : null;
};
protoOf(OpenLife).zs = function (name, today) {
  var tmp0_safe_receiver = this.ys(name);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = today.dd(fromInt(tmp0_safe_receiver)).toString();
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? '9999-12-31' : tmp1_elvis_lhs;
};
protoOf(OpenLife).at = function (name, today, $super) {
  today = today === VOID ? Companion_instance_12.xc() : today;
  return $super === VOID ? this.zs(name, today) : $super.zs.call(this, name, today);
};
protoOf(OpenLife).bt = function (sentence, german) {
  var text = german ? sentence : Lang_getInstance().jo(sentence);
  if (!this.vs_1.u7(text))
    return emptyList();
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = split(text, charArrayOf([_Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(33), _Char___init__impl__6a9atx(63), _Char___init__impl__6a9atx(59)]));
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (OpenLife_getInstance().vs_1.u7(element) && !OpenLife_getInstance().ws_1.u7(element)) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    var tmp = FoodListener_getInstance();
    // Inline function 'kotlin.text.replace' call
    var tmp$ret$3 = OpenLife_getInstance().vs_1.z7(element_0, ' ');
    var list = tmp.xo(tmp$ret$3, german);
    addAll(destination_0, list);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = destination_0.i();
  while (_iterator__ex2g4s_1.j()) {
    var element_1 = _iterator__ex2g4s_1.k();
    if (element_1.nl_1 >= 0.86) {
      destination_1.g(element_1);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_1, 10));
  var _iterator__ex2g4s_2 = destination_1.i();
  while (_iterator__ex2g4s_2.j()) {
    var item = _iterator__ex2g4s_2.k();
    var tmp$ret$10 = item.ml_1.zn_1;
    destination_2.g(tmp$ret$10);
  }
  return distinct(destination_2);
};
var OpenLife_instance;
function OpenLife_getInstance() {
  if (OpenLife_instance == null)
    new OpenLife();
  return OpenLife_instance;
}
function PackageReader() {
  PackageReader_instance = this;
  this.ct_1 = Regex_init_$Create$('(\\d+(?:[.,]\\d+)?)\\s*(kg|g|gr|mg|l|dl|cl|ml|stk|st\xFCck|pcs)\\b', RegexOption_IGNORE_CASE_getInstance());
}
protoOf(PackageReader).dt = function (blocks) {
  var tmp$ret$5;
  $l$block: {
    // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
    var _iterator__ex2g4s = blocks.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp0_safe_receiver = PackageReader_getInstance().ct_1.v7(element);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var tmp_0 = tmp0_safe_receiver.y8().m(1);
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = tmp_0 + ' ' + tmp0_safe_receiver.y8().m(2).toLowerCase();
      }
      var result = tmp;
      if (!(result == null)) {
        tmp$ret$5 = result;
        break $l$block;
      }
    }
    tmp$ret$5 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$5;
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
var PackageReader_instance;
function PackageReader_getInstance() {
  if (PackageReader_instance == null)
    new PackageReader();
  return PackageReader_instance;
}
function Item(name, amount, food, printed) {
  this.et_1 = name;
  this.ft_1 = amount;
  this.gt_1 = food;
  this.ht_1 = printed;
}
protoOf(Item).it = function (name, amount, food, printed) {
  return new Item(name, amount, food, printed);
};
protoOf(Item).jt = function (name, amount, food, printed, $super) {
  name = name === VOID ? this.et_1 : name;
  amount = amount === VOID ? this.ft_1 : amount;
  food = food === VOID ? this.gt_1 : food;
  printed = printed === VOID ? this.ht_1 : printed;
  return $super === VOID ? this.it(name, amount, food, printed) : $super.it.call(this, name, amount, food, printed);
};
protoOf(Item).toString = function () {
  return 'Item(name=' + this.et_1 + ', amount=' + this.ft_1 + ', food=' + this.gt_1 + ', printed=' + this.ht_1 + ')';
};
protoOf(Item).hashCode = function () {
  var result = getStringHashCode(this.et_1);
  result = imul_0(result, 31) + getStringHashCode(this.ft_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.gt_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ht_1) | 0;
  return result;
};
protoOf(Item).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Item))
    return false;
  if (!(this.et_1 === other.et_1))
    return false;
  if (!(this.ft_1 === other.ft_1))
    return false;
  if (!(this.gt_1 === other.gt_1))
    return false;
  if (!(this.ht_1 === other.ht_1))
    return false;
  return true;
};
function Piece(text, x, y, height, angle) {
  angle = angle === VOID ? 0.0 : angle;
  this.kt_1 = text;
  this.lt_1 = x;
  this.mt_1 = y;
  this.nt_1 = height;
  this.ot_1 = angle;
}
protoOf(Piece).pt = function (text, x, y, height, angle) {
  return new Piece(text, x, y, height, angle);
};
protoOf(Piece).qt = function (text, x, y, height, angle, $super) {
  text = text === VOID ? this.kt_1 : text;
  x = x === VOID ? this.lt_1 : x;
  y = y === VOID ? this.mt_1 : y;
  height = height === VOID ? this.nt_1 : height;
  angle = angle === VOID ? this.ot_1 : angle;
  return $super === VOID ? this.pt(text, x, y, height, angle) : $super.pt.call(this, text, x, y, height, angle);
};
protoOf(Piece).toString = function () {
  return 'Piece(text=' + this.kt_1 + ', x=' + this.lt_1 + ', y=' + this.mt_1 + ', height=' + this.nt_1 + ', angle=' + this.ot_1 + ')';
};
protoOf(Piece).hashCode = function () {
  var result = getStringHashCode(this.kt_1);
  result = imul_0(result, 31) + getNumberHashCode(this.lt_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.mt_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.nt_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ot_1) | 0;
  return result;
};
protoOf(Piece).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Piece))
    return false;
  if (!(this.kt_1 === other.kt_1))
    return false;
  if (!equals(this.lt_1, other.lt_1))
    return false;
  if (!equals(this.mt_1, other.mt_1))
    return false;
  if (!equals(this.nt_1, other.nt_1))
    return false;
  if (!equals(this.ot_1, other.ot_1))
    return false;
  return true;
};
function foodIn($this, name) {
  if ($this.cu_1.u7(name))
    return null;
  // Inline function 'kotlin.text.split' call
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = Regex_init_$Create$_0('[\\s./]+').h8(name, 0);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(element) > 0) {
      destination.g(element);
    }
  }
  var words = destination;
  var full = joinToString_0(words, ' ', VOID, VOID, VOID, VOID, ReceiptReader$foodIn$lambda);
  var tmp0_elvis_lhs = FoodLexicon_getInstance().gl(full);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$6 = full.toLowerCase();
    // Inline function 'kotlin.takeIf' call
    var this_0 = replace(replace(replace(tmp$ret$6, 'ue', '\xFC'), 'ae', '\xE4'), 'oe', '\xF6');
    var tmp_0;
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    if (!(this_0 === full.toLowerCase())) {
      tmp_0 = this_0;
    } else {
      tmp_0 = null;
    }
    var tmp1_safe_receiver = tmp_0;
    var tmp_1;
    if (tmp1_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = FoodLexicon_getInstance().gl(tmp1_safe_receiver);
    }
    tmp = tmp_1;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function quantity_0($this, m) {
  var tmp0_elvis_lhs = toDoubleOrNull(replace_0(m.y8().m(1), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(46)));
  var n = tmp0_elvis_lhs == null ? 1.0 : tmp0_elvis_lhs;
  var tmp;
  var tmp_0;
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  if (m.y8().m(2).toLowerCase() === 'kg') {
    tmp_0 = true;
  } else {
    tmp_0 = !(n % 1 === 0.0);
  }
  if (tmp_0) {
    tmp = to(1.0, grams($this, n));
  } else {
    tmp = to(n, '');
  }
  return tmp;
}
function grams($this, kilos) {
  return Amounts_getInstance().qr(roundToInt(kilos * 1000), 'g');
}
function tidy($this, t) {
  var tmp;
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.text.any' call
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(t)) {
      var element = charSequenceGet(t, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (isLowerCase(element)) {
        tmp$ret$1 = true;
        break $l$block;
      }
    }
    tmp$ret$1 = false;
  }
  if (tmp$ret$1) {
    tmp = t;
  } else {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$3 = t.toLowerCase();
    var tmp_0 = split(tmp$ret$3, charArrayOf([_Char___init__impl__6a9atx(32)]));
    tmp = joinToString_0(tmp_0, ' ', VOID, VOID, VOID, VOID, ReceiptReader$tidy$lambda);
  }
  return tmp;
}
function sam$kotlin_Comparator$0_8(function_0) {
  this.eu_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_8).a9 = function (a, b) {
  return this.eu_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).compare = function (a, b) {
  return this.a9(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).h2 = function () {
  return this.eu_1;
};
protoOf(sam$kotlin_Comparator$0_8).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.h2(), other.h2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_8).hashCode = function () {
  return hashCode_0(this.h2());
};
function ReceiptReader$rows$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.mt_1;
  var tmp$ret$1 = b.mt_1;
  return compareValues(tmp, tmp$ret$1);
}
function ReceiptReader$rows$lambda_0(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.lt_1;
  var tmp$ret$1 = b.lt_1;
  return compareValues(tmp, tmp$ret$1);
}
function ReceiptReader$rows$lambda_1(it) {
  // Inline function 'kotlin.text.trim' call
  var this_0 = it.kt_1;
  return toString_1(trim_0(isCharSequence(this_0) ? this_0 : THROW_CCE()));
}
function ReceiptReader$read$Raw(name, count, weight, printed) {
  this.fu_1 = name;
  this.gu_1 = count;
  this.hu_1 = weight;
  this.iu_1 = printed;
}
function ReceiptReader$read$lambda(it) {
  return replace_0(it.q1(), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(46));
}
function ReceiptReader$foodIn$lambda(it) {
  var tmp = ReceiptReader_getInstance().du_1;
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = it.toLowerCase();
  var tmp0_elvis_lhs = tmp.t1(tmp$ret$1);
  return tmp0_elvis_lhs == null ? it : tmp0_elvis_lhs;
}
function ReceiptReader$tidy$lambda(w) {
  // Inline function 'kotlin.text.replaceFirstChar' call
  var tmp;
  // Inline function 'kotlin.text.isNotEmpty' call
  if (charSequenceLength(w) > 0) {
    // Inline function 'kotlin.text.uppercase' call
    var this_0 = charCodeAt(w, 0);
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$4 = toString(this_0).toUpperCase();
    tmp = toString_1(tmp$ret$4) + substring_0(w, 1);
  } else {
    tmp = w;
  }
  return tmp;
}
function ReceiptReader() {
  ReceiptReader_instance = this;
  this.rt_1 = '-?\\d{1,4}[.,]\\d{2}-?';
  this.st_1 = Regex_init_$Create$_0('(?<![\\d.,])' + this.rt_1 + '(?![\\d.,])');
  this.tt_1 = Regex_init_$Create$_0('\\d+(?:[.,]\\d{1,3})?');
  this.ut_1 = Regex_init_$Create$_0('(?:\\s+(?:\\d{1,2}|\\d{1,2}[.,]\\d{3}|' + this.rt_1 + ')){0,4}\\s+(?:CHF|EUR|\u20AC)?\\s*' + this.rt_1 + '\\s*(?:CHF|EUR|\u20AC)?(?:\\s+[A-Z0-9*#]{1,2}){0,2}\\s*$');
  this.vt_1 = Regex_init_$Create$_0('-\\s*\\d|\\d-(?:\\s|$)');
  this.wt_1 = Regex_init_$Create$('(?<![\\d.,])(\\d{1,2}(?:[.,]\\d{1,3})?)\\s*(kg|stk\\.?|st\xFCck|st\\.?|pcs)?\\s*[x\xD7*]\\s*(?:(?:CHF|EUR|\u20AC)\\s*)?\\d{1,4}[.,]\\d{2}(?:\\s*(?:CHF|EUR|\u20AC))?(?:\\s*/\\s*kg)?', RegexOption_IGNORE_CASE_getInstance());
  this.xt_1 = Regex_init_$Create$('^\\s*(\\d{1,2})\\s*[x\xD7]\\s+', RegexOption_IGNORE_CASE_getInstance());
  this.yt_1 = Regex_init_$Create$_0('(?<!\\S)\\d{5,14}(?!\\S)');
  this.zt_1 = Regex_init_$Create$('\\d+(?:[.,]\\d+)?\\s*(?:kg|gr|g|mg|cl|dl|ml|l|stk|st\xFCck|pcs|er)\\b\\.?', RegexOption_IGNORE_CASE_getInstance());
  this.au_1 = Regex_init_$Create$('^\\W*(?:total|summe|gesamt|zu\\s*zahlen|zu\\s*bezahlen|zwischensumme|subtotal|betrag|sub-total|balance\\s*due|amount\\s*due)\\b', RegexOption_IGNORE_CASE_getInstance());
  this.bu_1 = Regex_init_$Create$('rabatt|aktion\\b|cumulus|supercard|gutschein|coupon|\\bbon\\b|discount|savings|ersparnis|gespart|mwst|\\bust\\b|steuer|\\btax\\b|\\bvat\\b|pfand|\\bdepot\\b|leergut|rundung|r[\xFCu]ckgeld|kreditkarte|maestro|twint|visa|mastercard|punkte|\\btel\\b|\\bfiliale\\b', RegexOption_IGNORE_CASE_getInstance());
  this.cu_1 = Regex_init_$Create$('tragtasche|einkaufst|beutel\\b|abfall|m\xFCll|papier|k[\xFCu]chenrolle|haushaltrolle|taschent|serviette|sp[\xFCu]lmittel|waschm|weichsp|reinig|putz|shampoo|dusch|seife|zahn|deo\\b|creme\\s*hand|handcreme|windel|binden|tampon|batterie|kerze|folie|katzen|hunde|tierfutter|blumen(?!kohl)|rosen(?!kohl)|tulpen|zeitung|zeitschrift|zigarett|\\bbag\\b|detergent|toilet|tissue|soap|toothp|battery|batteries|candle|\\bcat\\b|\\bdog\\b', RegexOption_IGNORE_CASE_getInstance());
  this.du_1 = mapOf([to('tom', 'Tomaten'), to('kart', 'Kartoffeln'), to('kartof', 'Kartoffeln'), to('jog', 'Joghurt'), to('joh', 'Joghurt'), to('vollm', 'Vollmilch'), to('drinkm', 'Milch'), to('schok', 'Schokolade'), to('schoko', 'Schokolade'), to('zwieb', 'Zwiebeln'), to('gurk', 'Gurke'), to('papr', 'Paprika'), to('champ', 'Champignons'), to('mozz', 'Mozzarella'), to('parm', 'Parmesan'), to('poul', 'Poulet'), to('pouletbr', 'Pouletbrust'), to('hackfl', 'Hackfleisch'), to('rindshack', 'Rindshackfleisch'), to('teigw', 'Teigwaren'), to('spagh', 'Spaghetti'), to('zitr', 'Zitronen'), to('aepfel', '\xC4pfel'), to('oliv', 'Oliven\xF6l'), to('knobl', 'Knoblauch'), to('brok', 'Brokkoli'), to('blumenk', 'Blumenkohl')]);
}
protoOf(ReceiptReader).ju = function (pieces) {
  if (pieces.s())
    return emptyList();
  var tmp = Math_instance;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(pieces, 10));
  var _iterator__ex2g4s = pieces.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = item.ot_1;
    destination.g(tmp$ret$0);
  }
  var a = -tmp.ku(sorted(destination).m(pieces.l() / 2 | 0));
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(pieces, 10));
  var _iterator__ex2g4s_0 = pieces.i();
  while (_iterator__ex2g4s_0.j()) {
    var item_0 = _iterator__ex2g4s_0.k();
    // Inline function 'kotlin.math.cos' call
    var tmp$ret$3 = Math.cos(a);
    var tmp_0 = item_0.lt_1 * tmp$ret$3;
    // Inline function 'kotlin.math.sin' call
    var tmp$ret$4 = Math.sin(a);
    var tmp_1 = tmp_0 - item_0.mt_1 * tmp$ret$4;
    // Inline function 'kotlin.math.sin' call
    var tmp$ret$5 = Math.sin(a);
    var tmp_2 = item_0.lt_1 * tmp$ret$5;
    // Inline function 'kotlin.math.cos' call
    var tmp$ret$6 = Math.cos(a);
    var tmp$ret$7 = item_0.qt(VOID, tmp_1, tmp_2 + item_0.mt_1 * tmp$ret$6);
    destination_0.g(tmp$ret$7);
  }
  // Inline function 'kotlin.collections.sortedBy' call
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_3 = ReceiptReader$rows$lambda;
  var tmp$ret$10 = new sam$kotlin_Comparator$0_8(tmp_3);
  var straight = sortedWith(destination_0, tmp$ret$10);
  var rows = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = straight.i();
  while (_iterator__ex2g4s_1.j()) {
    var p = _iterator__ex2g4s_1.k();
    var tmp0_safe_receiver = lastOrNull(rows);
    var tmp_4;
    if (tmp0_safe_receiver == null) {
      tmp_4 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_5;
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp0_safe_receiver, 10));
      var _iterator__ex2g4s_2 = tmp0_safe_receiver.i();
      while (_iterator__ex2g4s_2.j()) {
        var item_1 = _iterator__ex2g4s_2.k();
        var tmp$ret$12 = item_1.mt_1;
        destination_1.g(tmp$ret$12);
      }
      // Inline function 'kotlin.math.abs' call
      var x = average(destination_1) - p.mt_1;
      var tmp_6 = Math.abs(x);
      var tmp0 = p.nt_1;
      // Inline function 'kotlin.collections.maxOf' call
      var iterator = tmp0_safe_receiver.i();
      if (!iterator.j())
        throw NoSuchElementException_init_$Create$();
      var maxValue = iterator.k().nt_1;
      while (iterator.j()) {
        var v = iterator.k().nt_1;
        // Inline function 'kotlin.comparisons.maxOf' call
        var a_0 = maxValue;
        maxValue = Math.max(a_0, v);
      }
      // Inline function 'kotlin.comparisons.minOf' call
      var b = maxValue;
      if (tmp_6 < 0.55 * Math.min(tmp0, b)) {
        tmp_5 = tmp0_safe_receiver;
      } else {
        tmp_5 = null;
      }
      tmp_4 = tmp_5;
    }
    var row = tmp_4;
    if (!(row == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      row.g(p);
    } else {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = mutableListOf([p]);
      rows.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(rows, 10));
  var _iterator__ex2g4s_3 = rows.i();
  while (_iterator__ex2g4s_3.j()) {
    var item_2 = _iterator__ex2g4s_3.k();
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_7 = ReceiptReader$rows$lambda_0;
    var tmp$ret$25 = new sam$kotlin_Comparator$0_8(tmp_7);
    var tmp_8 = sortedWith(item_2, tmp$ret$25);
    var tmp$ret$27 = joinToString_0(tmp_8, '  ', VOID, VOID, VOID, VOID, ReceiptReader$rows$lambda_1);
    destination_2.g(tmp$ret$27);
  }
  return destination_2;
};
protoOf(ReceiptReader).lu = function (rows, german, region) {
  var out = ArrayList_init_$Create$();
  var ahead = null;
  var _iterator__ex2g4s = rows.i();
  $l$loop_6: while (_iterator__ex2g4s.j()) {
    var line = _iterator__ex2g4s.k();
    var tmp0 = replace_0(line, _Char___init__impl__6a9atx(8217), _Char___init__impl__6a9atx(39));
    // Inline function 'kotlin.text.replace' call
    // Inline function 'kotlin.text.trim' call
    var this_0 = Regex_init_$Create$_0('(\\d)\\s*([.,])\\s+(\\d{2})\\b').z7(tmp0, '$1$2$3');
    var row = toString_1(trim_0(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    if (this.au_1.u7(row)) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!out.s())
        break $l$loop_6;
      else {
        continue $l$loop_6;
      }
    }
    if (this.bu_1.u7(row))
      continue $l$loop_6;
    var times = this.wt_1.v7(row);
    // Inline function 'kotlin.text.replace' call
    var tmp0_0 = this.wt_1.z7(row, ' ');
    // Inline function 'kotlin.text.replace' call
    // Inline function 'kotlin.text.trim' call
    var this_1 = this.st_1.z7(tmp0_0, ' ');
    var rest = toString_1(trim_0(isCharSequence(this_1) ? this_1 : THROW_CCE()));
    var tmp;
    if (!(times == null)) {
      // Inline function 'kotlin.text.count' call
      var count = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(rest)) {
        var element = charSequenceGet(rest, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (isLetter(element)) {
          count = count + 1 | 0;
        }
      }
      tmp = count < 3;
    } else {
      tmp = false;
    }
    if (tmp) {
      var what = quantity_0(this, times);
      var last_0 = lastOrNull(out);
      var tmp_0;
      if (!(last_0 == null) && last_0.gu_1 === 1.0) {
        // Inline function 'kotlin.text.isEmpty' call
        var this_2 = last_0.hu_1;
        tmp_0 = charSequenceLength(this_2) === 0;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        last_0.gu_1 = what.x9_1;
        last_0.hu_1 = what.y9_1;
      } else {
        ahead = what;
      }
      continue $l$loop_6;
    }
    var tmp0_elvis_lhs = this.ut_1.v7(row);
    var tmp_1;
    if (tmp0_elvis_lhs == null) {
      continue $l$loop_6;
    } else {
      tmp_1 = tmp0_elvis_lhs;
    }
    var tail = tmp_1;
    if (this.vt_1.u7(tail.q1()))
      continue $l$loop_6;
    var tmp_2 = this.tt_1.x7(tail.q1());
    var numbers = toList_1(map(tmp_2, ReceiptReader$read$lambda));
    var tmp$ret$9;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp_3;
      if (isInterface(numbers, Collection)) {
        tmp_3 = numbers.s();
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp$ret$9 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = numbers.i();
      while (_iterator__ex2g4s_0.j()) {
        var element_0 = _iterator__ex2g4s_0.k();
        // Inline function 'kotlin.text.matches' call
        if (Regex_init_$Create$_0('\\d+\\.\\d{2}').t7(element_0)) {
          tmp$ret$9 = false;
          break $l$block_0;
        }
      }
      tmp$ret$9 = true;
    }
    if (tmp$ret$9)
      continue $l$loop_6;
    var name = substring(row, 0, tail.b8().gb_1);
    var count_0 = 1.0;
    var weight = '';
    var first_0 = first(numbers);
    // Inline function 'kotlin.text.matches' call
    if (Regex_init_$Create$_0('\\d+\\.\\d{3}').t7(first_0))
      weight = grams(this, toDouble(first_0));
    else {
      var tmp_4;
      if (numbers.l() >= 2) {
        // Inline function 'kotlin.text.matches' call
        tmp_4 = Regex_init_$Create$_0('\\d{1,2}').t7(first_0);
      } else {
        tmp_4 = false;
      }
      if (tmp_4)
        count_0 = toDouble(first_0);
      else {
        var tmp_5;
        var tmp_6;
        if (numbers.l() >= 3) {
          // Inline function 'kotlin.math.abs' call
          var x = toDouble(first_0) * toDouble(numbers.m(1)) - toDouble(last(numbers));
          tmp_6 = Math.abs(x) < 0.03;
        } else {
          tmp_6 = false;
        }
        if (tmp_6) {
          tmp_5 = !(toDouble(first_0) % 1 === 0.0);
        } else {
          tmp_5 = false;
        }
        if (tmp_5)
          weight = grams(this, toDouble(first_0));
        else {
          var tmp_7;
          if (numbers.l() >= 3 && toDouble(first_0) % 1 === 0.0) {
            // Inline function 'kotlin.math.abs' call
            var x_0 = toDouble(first_0) * toDouble(numbers.m(1)) - toDouble(last(numbers));
            tmp_7 = Math.abs(x_0) < 0.03;
          } else {
            tmp_7 = false;
          }
          if (tmp_7)
            count_0 = toDouble(first_0);
        }
      }
    }
    if (!(times == null)) {
      var q = quantity_0(this, times);
      count_0 = q.x9_1;
      weight = q.y9_1;
      var tmp0_1 = name;
      // Inline function 'kotlin.text.replace' call
      name = this.wt_1.z7(tmp0_1, ' ');
    }
    var tmp1_safe_receiver = this.xt_1.v7(name);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      if (count_0 === 1.0)
        count_0 = toDouble(tmp1_safe_receiver.y8().m(1));
      var tmp0_2 = name;
      // Inline function 'kotlin.text.removeRange' call
      var range = tmp1_safe_receiver.b8();
      name = toString_1(removeRange_0(isCharSequence(tmp0_2) ? tmp0_2 : THROW_CCE(), range));
    }
    var tmp0_3 = name;
    // Inline function 'kotlin.text.replace' call
    var tmp0_4 = this.yt_1.z7(tmp0_3, ' ');
    // Inline function 'kotlin.text.replace' call
    var tmp$ret$21 = Regex_init_$Create$_0('\\s+').z7(tmp0_4, ' ');
    name = trim(tmp$ret$21, charArrayOf([_Char___init__impl__6a9atx(32), _Char___init__impl__6a9atx(42), _Char___init__impl__6a9atx(45), _Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(58)]));
    // Inline function 'kotlin.text.count' call
    var count_1 = 0;
    var indexedObject = name;
    var inductionVariable_0 = 0;
    while (inductionVariable_0 < charSequenceLength(indexedObject)) {
      var element_1 = charSequenceGet(indexedObject, inductionVariable_0);
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (isLetter(element_1)) {
        count_1 = count_1 + 1 | 0;
      }
    }
    if (count_1 < 3)
      continue $l$loop_6;
    var tmp2_safe_receiver = ahead;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp_8;
      if (count_0 === 1.0) {
        // Inline function 'kotlin.text.isEmpty' call
        var this_3 = weight;
        tmp_8 = charSequenceLength(this_3) === 0;
      } else {
        tmp_8 = false;
      }
      if (tmp_8) {
        count_0 = tmp2_safe_receiver.x9_1;
        weight = tmp2_safe_receiver.y9_1;
      }
    }
    ahead = null;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_2 = new ReceiptReader$read$Raw(name, count_0, weight, name);
    out.g(element_2);
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(out, 10));
  var _iterator__ex2g4s_1 = out.i();
  while (_iterator__ex2g4s_1.j()) {
    var item = _iterator__ex2g4s_1.k();
    var size = PackageReader_getInstance().dt(listOf(item.fu_1));
    var tmp0_5 = item.fu_1;
    // Inline function 'kotlin.text.replace' call
    var tmp0_6 = ReceiptReader_getInstance().zt_1.z7(tmp0_5, ' ');
    // Inline function 'kotlin.text.replace' call
    // Inline function 'kotlin.text.trim' call
    var this_4 = Regex_init_$Create$_0('\\s+').z7(tmp0_6, ' ');
    var plain = toString_1(trim_0(isCharSequence(this_4) ? this_4 : THROW_CCE()));
    var food = foodIn(ReceiptReader_getInstance(), plain);
    var tmp_9;
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_5 = item.hu_1;
    if (charSequenceLength(this_5) > 0) {
      tmp_9 = item.hu_1;
    } else {
      var tmp_10;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(size) > 0) {
        tmp_10 = !(item.gu_1 === 1.0);
      } else {
        tmp_10 = false;
      }
      if (tmp_10) {
        var tmp0_safe_receiver = Amounts_getInstance().yc(size);
        var tmp_11;
        if (tmp0_safe_receiver == null) {
          tmp_11 = null;
        } else {
          // Inline function 'kotlin.let' call
          var v = tmp0_safe_receiver.z9();
          var u = tmp0_safe_receiver.aa();
          tmp_11 = Amounts_getInstance().qr(v * item.gu_1, u);
        }
        var tmp1_elvis_lhs = tmp_11;
        tmp_9 = tmp1_elvis_lhs == null ? '' + roundToInt(item.gu_1) + ' \xD7 ' + size : tmp1_elvis_lhs;
      } else {
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(size) > 0) {
          tmp_9 = size;
        } else {
          if (!(item.gu_1 === 1.0)) {
            tmp_9 = roundToInt(item.gu_1).toString();
          } else {
            tmp_9 = '';
          }
        }
      }
    }
    var amount = tmp_9;
    var tmp3_safe_receiver = food == null ? null : food.ri_1;
    var tmp4_elvis_lhs = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.pi(german, region);
    var tmp$ret$36 = new Item(tmp4_elvis_lhs == null ? tidy(ReceiptReader_getInstance(), plain) : tmp4_elvis_lhs, amount, !(food == null), item.iu_1);
    destination.g(tmp$ret$36);
  }
  var items = destination;
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination_0 = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_2 = items.i();
  while (_iterator__ex2g4s_2.j()) {
    var element_3 = _iterator__ex2g4s_2.k();
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var key = element_3.et_1.toLowerCase();
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination_0.t1(key);
    var tmp_12;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination_0.v3(key, answer);
      tmp_12 = answer;
    } else {
      tmp_12 = value;
    }
    var list = tmp_12;
    list.g(element_3);
  }
  // Inline function 'kotlin.collections.map' call
  var this_6 = destination_0.v1();
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
  var _iterator__ex2g4s_3 = this_6.i();
  while (_iterator__ex2g4s_3.j()) {
    var item_0 = _iterator__ex2g4s_3.k();
    // Inline function 'kotlin.collections.reduce' call
    var iterator = item_0.i();
    if (!iterator.j())
      throw UnsupportedOperationException_init_$Create$_0("Empty collection can't be reduced.");
    var accumulator = iterator.k();
    while (iterator.j()) {
      var tmp0_7 = accumulator;
      var b = iterator.k();
      var tmp_13 = Amounts_getInstance();
      // Inline function 'kotlin.text.ifEmpty' call
      var this_7 = tmp0_7.ft_1;
      var tmp_14;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(this_7) === 0) {
        tmp_14 = '1';
      } else {
        tmp_14 = this_7;
      }
      var tmp_15 = tmp_14;
      // Inline function 'kotlin.text.ifEmpty' call
      var this_8 = b.ft_1;
      var tmp_16;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(this_8) === 0) {
        tmp_16 = '1';
      } else {
        tmp_16 = this_8;
      }
      var tmp$ret$51 = tmp_16;
      var tmp0_elvis_lhs_0 = tmp_13.mu(tmp_15, tmp$ret$51);
      var tmp_17;
      if (tmp0_elvis_lhs_0 == null) {
        // Inline function 'kotlin.text.ifEmpty' call
        var this_9 = tmp0_7.ft_1;
        var tmp_18;
        // Inline function 'kotlin.text.isEmpty' call
        if (charSequenceLength(this_9) === 0) {
          tmp_18 = b.ft_1;
        } else {
          tmp_18 = this_9;
        }
        tmp_17 = tmp_18;
      } else {
        tmp_17 = tmp0_elvis_lhs_0;
      }
      accumulator = tmp0_7.jt(VOID, tmp_17);
    }
    var tmp$ret$57 = accumulator;
    destination_1.g(tmp$ret$57);
  }
  return destination_1;
};
var ReceiptReader_instance;
function ReceiptReader_getInstance() {
  if (ReceiptReader_instance == null)
    new ReceiptReader();
  return ReceiptReader_instance;
}
function LeftoverDays() {
  LeftoverDays_instance = this;
  this.nu_1 = 2;
  this.ou_1 = 1;
  this.pu_1 = Regex_init_$Create$_0('reis\\b|\\brice\\b(?! (noodle|paper|vinegar|wine))|\\briz\\b|\\briso\\b|risotto|\\barroz\\b|paella|biryani');
}
protoOf(LeftoverDays).qu = function (foods) {
  var tmp;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp_0;
    if (isInterface(foods, Collection)) {
      tmp_0 = foods.s();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = foods.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp_1 = LeftoverDays_getInstance().pu_1;
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = element.toLowerCase();
      if (tmp_1.u7(tmp$ret$2)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  if (tmp$ret$0) {
    tmp = 1;
  } else {
    tmp = 2;
  }
  return tmp;
};
var LeftoverDays_instance;
function LeftoverDays_getInstance() {
  if (LeftoverDays_instance == null)
    new LeftoverDays();
  return LeftoverDays_instance;
}
var Region_CH_instance;
var Region_DE_instance;
var Region_AT_instance;
var Region_FR_instance;
var Region_IT_instance;
var Region_ES_instance;
var Region_NL_instance;
var Region_BE_instance;
var Region_GB_instance;
var Region_US_instance;
var Region_CA_instance;
var Region_AU_instance;
var Region_INTL_instance;
function Companion_16() {
}
var Companion_instance_16;
function Companion_getInstance_16() {
  return Companion_instance_16;
}
var Region_entriesInitialized;
function Region_initEntries() {
  if (Region_entriesInitialized)
    return Unit_instance;
  Region_entriesInitialized = true;
  Region_CH_instance = new Region('CH', 0, 'Schweiz', 'Switzerland', ['CH', 'LI']);
  Region_DE_instance = new Region('DE', 1, 'Deutschland', 'Germany', ['DE']);
  Region_AT_instance = new Region('AT', 2, '\xD6sterreich', 'Austria', ['AT']);
  Region_FR_instance = new Region('FR', 3, 'Frankreich', 'France', ['FR', 'MC']);
  Region_IT_instance = new Region('IT', 4, 'Italien', 'Italy', ['IT', 'SM', 'VA']);
  Region_ES_instance = new Region('ES', 5, 'Spanien', 'Spain', ['ES', 'AD']);
  Region_NL_instance = new Region('NL', 6, 'Niederlande', 'Netherlands', ['NL']);
  Region_BE_instance = new Region('BE', 7, 'Belgien', 'Belgium', ['BE', 'LU']);
  Region_GB_instance = new Region('GB', 8, 'Grossbritannien & Irland', 'United Kingdom & Ireland', ['GB', 'IE']);
  Region_US_instance = new Region('US', 9, 'USA', 'United States', ['US']);
  Region_CA_instance = new Region('CA', 10, 'Kanada', 'Canada', ['CA']);
  Region_AU_instance = new Region('AU', 11, 'Australien & Neuseeland', 'Australia & New Zealand', ['AU', 'NZ']);
  Region_INTL_instance = new Region('INTL', 12, 'Anderes Land', 'Another country', []);
}
function Region(name, ordinal, de, en, codes) {
  Enum.call(this, name, ordinal);
  this.tu_1 = de;
  this.uu_1 = en;
  this.vu_1 = codes;
}
function Pantry$Item$recipeKey$delegate$lambda(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.fi_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (!(tmp0_safe_receiver === '-')) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this$0.fi_1 == null ? RecipeBook_getInstance().vr(this$0.bi_1) : null : tmp1_elvis_lhs;
  };
}
function Item_0(de, ch, at, en, key) {
  key = key === VOID ? null : key;
  this.bi_1 = de;
  this.ci_1 = ch;
  this.di_1 = at;
  this.ei_1 = en;
  this.fi_1 = key;
  var tmp = this;
  tmp.gi_1 = lazy(Pantry$Item$recipeKey$delegate$lambda(this));
}
function Shelf(de, en, items) {
  this.ii_1 = de;
  this.ji_1 = en;
  this.ki_1 = items;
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
      var tmp$ret$5 = toString_1(trim_0(isCharSequence(item_0) ? item_0 : THROW_CCE()));
      destination_1.g(tmp$ret$5);
    }
    var p = destination_1;
    var tmp = p.m(0);
    // Inline function 'kotlin.text.ifEmpty' call
    var this_1 = p.m(1);
    var tmp_0;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_1) === 0) {
      tmp_0 = p.m(0);
    } else {
      tmp_0 = this_1;
    }
    var tmp_1 = tmp_0;
    // Inline function 'kotlin.text.ifEmpty' call
    var this_2 = p.m(2);
    var tmp_2;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_2) === 0) {
      tmp_2 = p.m(0);
    } else {
      tmp_2 = this_2;
    }
    var tmp$ret$13 = tmp_2;
    var tmp$ret$14 = new Item_0(tmp, tmp_1, tmp$ret$13, p.m(3), getOrNull_0(p, 4));
    destination_0.g(tmp$ret$14);
  }
  return new Shelf(de, en, destination_0);
}
function _get_shelfByName__7tglad($this) {
  var tmp0 = $this.ij_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('shelfByName', 1, tmp, Pantry$_get_shelfByName_$ref_pfpolu(), null);
  return tmp0.q1();
}
function _get_shelfByKey__vtso4z($this) {
  var tmp0 = $this.jj_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('shelfByKey', 1, tmp, Pantry$_get_shelfByKey_$ref_gmok5a(), null);
  return tmp0.q1();
}
function _get_BY_NAME__mkh0ce($this) {
  var tmp0 = $this.lj_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('BY_NAME', 1, tmp, Pantry$_get_BY_NAME_$ref_6vz207(), null);
  return tmp0.q1();
}
function Pantry$shelfByName$delegate$lambda() {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  var _iterator__ex2g4s = Pantry_getInstance().kj_1.i();
  while (_iterator__ex2g4s.j()) {
    var s = _iterator__ex2g4s.k();
    var _iterator__ex2g4s_0 = s.ki_1.i();
    while (_iterator__ex2g4s_0.j()) {
      var i = _iterator__ex2g4s_0.k();
      var _iterator__ex2g4s_1 = listOf_0([i.bi_1, i.ci_1, i.di_1, i.ei_1, replace(i.ci_1, '\xDF', 'ss')]).i();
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
function Pantry$_get_shelfByName_$ref_pfpolu() {
  return function (p0) {
    return _get_shelfByName__7tglad(p0);
  };
}
function Pantry$shelfByKey$delegate$lambda() {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  var _iterator__ex2g4s = Pantry_getInstance().kj_1.i();
  while (_iterator__ex2g4s.j()) {
    var s = _iterator__ex2g4s.k();
    var _iterator__ex2g4s_0 = s.ki_1.i();
    while (_iterator__ex2g4s_0.j()) {
      var i = _iterator__ex2g4s_0.k();
      var tmp0_elvis_lhs = i.fi_1;
      var tmp1_safe_receiver = tmp0_elvis_lhs == null ? RecipeBook_getInstance().vr(i.bi_1) : tmp0_elvis_lhs;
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
function Pantry$_get_shelfByKey_$ref_gmok5a() {
  return function (p0) {
    return _get_shelfByKey__vtso4z(p0);
  };
}
function Pantry$BY_NAME$delegate$lambda() {
  var m = HashMap_init_$Create$();
  var _iterator__ex2g4s = Pantry_getInstance().mj().i();
  while (_iterator__ex2g4s.j()) {
    var i = _iterator__ex2g4s.k();
    var _iterator__ex2g4s_0 = listOf_0([i.bi_1, i.ci_1, replace(i.ci_1, '\xDF', 'ss'), i.di_1, i.ei_1]).i();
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
  tmp.ij_1 = lazy(Pantry$shelfByName$delegate$lambda);
  var tmp_0 = this;
  tmp_0.jj_1 = lazy(Pantry$shelfByKey$delegate$lambda);
  this.kj_1 = listOf_0([shelf(this, 'Gem\xFCse', 'Vegetables', "\n            M\xF6hren|R\xFCebli|Karotten|carrots\n            Paprika|Peperoni||bell peppers|pepper\n            Zucchini|Zucchetti||zucchini\n            Tomaten||Paradeiser|tomatoes\n            Cherrytomaten|||cherry tomatoes\n            Zwiebeln|||onions\n            Rote Zwiebeln|||red onions\n            Schalotten|||shallots\n            Knoblauch|||garlic\n            Kartoffeln||Erd\xE4pfel|potatoes\n            S\xFC\xDFkartoffeln|||sweet potatoes\n            Lauch|||leek\n            Rote Bete|Randen|Rote R\xFCben|beetroot\n            Fenchel|||fennel\n            Knollensellerie|||celeriac\n            Stangensellerie|||celery\n            Kohlrabi|||kohlrabi\n            Radieschen|Radiesli||radishes\n            Spargel|||asparagus\n            Fr\xFChlingszwiebeln|||spring onions\n            Champignons|||mushrooms\n            Steinpilze|||porcini\n            Pfifferlinge|Eierschw\xE4mmli|Eierschwammerl|chanterelles\n            Shiitake-Pilze|||shiitake mushrooms\n            Spinat|||spinach\n            Mangold|||chard\n            Brokkoli|Broccoli||broccoli\n            Blumenkohl||Karfiol|cauliflower\n            Rotkohl|Rotkabis|Rotkraut|red cabbage\n            Wei\xDFkohl|Weisskabis|Wei\xDFkraut|white cabbage\n            Wirsing|Wirz|Kohl|savoy cabbage\n            Rosenkohl|||brussels sprouts\n            Gr\xFCnkohl|Federkohl||kale\n            Pak Choi|||pak choi\n            Chinakohl|||chinese cabbage\n            K\xFCrbis|||pumpkin\n            Gurke|||cucumber\n            Feldsalat|N\xFCsslisalat|Vogerlsalat|lamb's lettuce\n            Kopfsalat|||lettuce\n            Eisbergsalat|||iceberg lettuce\n            Rucola|||rocket salad\n            Chicor\xE9e|||chicory\n            Avocado|||avocado\n            Ingwer|||ginger\n            Chili|Peperoncini||chili\n            Aubergine||Melanzani|eggplant\n            Mais|||sweetcorn\n            Gr\xFCne Bohnen|Bohnen|Fisolen|green beans\n            Zuckerschoten|Kefen||sugar snap peas\n            Erbsen|Erbsli||peas\n            Pastinaken|||parsnips\n            Petersilienwurzel|||parsley root\n            Topinambur|||jerusalem artichokes\n            Artischocken|||artichokes\n            Fleischtomaten|||beefsteak tomatoes\n            Datteltomaten|||plum cherry tomatoes|tomato\n            Spitzpaprika|Spitzpeperoni||pointed peppers\n            Bratpaprika|Bratpeperoni||padr\xF3n peppers\n            Gelbe Zucchini|Gelbe Zucchetti||yellow zucchini\n            Violette Kartoffeln||Violette Erd\xE4pfel|purple potatoes\n            Babykartoffeln|Raclettekartoffeln|Heurige Erd\xE4pfel|baby potatoes\n            Wei\xDFe Zwiebeln|||white onions\n            B\xE4rlauch|||wild garlic (ramsons) herb|herbs\n            Austernpilze|||oyster mushrooms\n            Kr\xE4uterseitlinge|||king oyster mushrooms|mushroom\n            Portobello-Pilze|||portobello mushrooms\n            Enoki-Pilze|||enoki mushrooms\n            Getrocknete Steinpilze|||dried porcini\n            Morcheln|||morel mushrooms|mushroom\n            Babyspinat|||baby spinach\n            Romanesco|||romanesco|broccoli\n            St\xE4ngelkohl|Cima di Rapa||broccoli rabe|broccoli\n            Bimi|||tenderstem broccoli|broccoli\n            Spitzkohl|Spitzkabis|Spitzkraut|pointed cabbage|cabbage\n            Butternut-K\xFCrbis|||butternut squash\n            Hokkaidok\xFCrbis|Knirps-K\xFCrbis||red kuri squash\n            Mini-Gurken|||mini cucumbers\n            Romanasalat|Lattich||romaine lettuce\n            Endivie|||endive lettuce\n            Radicchio|Cicorino rosso||radicchio|lettuce\n            Eichblattsalat|||oak leaf lettuce\n            Kresse|||garden cress herb|herbs\n            Brunnenkresse|||watercress herb|herbs\n            Rettich|||daikon radish\n            Meerrettich||Kren|horseradish|radish\n            Schwarzwurzeln|||black salsify\n            Steckr\xFCben|Bodenkohlrabi||rutabaga|rootveg\n            Wei\xDFe R\xFCben|R\xE4ben||turnips|rootveg\n            Gr\xFCner Spargel|||green asparagus\n            Wei\xDFer Spargel|||white asparagus\n            Okraschoten|||okra|vegmix\n            Maiskolben|||corn on the cob\n            Babymais|||baby corn\n            Dicke Bohnen|Saubohnen|Puffbohnen|broad beans|beans\n            Sojasprossen|||bean sprouts|vegmix\n            Jackfruit|||jackfruit|fruit\n            Yamswurzel|||yam|rootveg\n            Maniok|||cassava|rootveg\n            Kochbananen|||plantains|banana\n            Habanero|||habanero chili|chili\n            Jalape\xF1os|||jalape\xF1os\n        "), shelf(this, 'Obst', 'Fruit', '\n            \xC4pfel|||apples\n            Birnen|||pears\n            Bananen|||bananas\n            Zitronen|||lemons\n            Limetten|||limes\n            Orangen|||oranges\n            Mandarinen|||mandarins\n            Trauben|||grapes\n            Kiwis|||kiwis\n            Mango|||mango\n            Ananas|||pineapple\n            Erdbeeren||Erdbeeren|strawberries\n            Himbeeren|||raspberries\n            Heidelbeeren|||blueberries\n            Kirschen|||cherries|berries\n            Pfirsiche|||peaches\n            Aprikosen||Marillen|apricots\n            Pflaumen|Zwetschgen|Zwetschken|plums\n            Melone|||melon\n            Granatapfel|||pomegranate\n            Rosinen|||raisins\n            Datteln|||dates\n            Getrocknete Aprikosen|||dried apricots\n            Nektarinen|||nectarines\n            Mirabellen|||mirabelle plums|fruit\n            Brombeeren|||blackberries\n            Johannisbeeren||Ribisel|redcurrants|berries\n            Stachelbeeren|||gooseberries|berries\n            Cranberrys|||cranberries\n            Preiselbeeren|||lingonberries|berries\n            Holunderbeeren|||elderberries|berries\n            Wassermelone|||watermelon\n            Honigmelone|||honeydew melon|fruit\n            Papaya|||papaya|fruit\n            Passionsfrucht|||passion fruit|fruit\n            Litschis|||lychees|fruit\n            Kaki|||persimmon|fruit\n            Feigen|||figs|fruit\n            Getrocknete Feigen|||dried figs|fruit\n            Quitten|||quinces|fruit\n            Rhabarber|||rhubarb|fruit\n            Grapefruit|||grapefruit\n            Clementinen|||clementines\n            Blutorangen|||blood oranges\n            Sternfrucht|||star fruit|fruit\n            Drachenfrucht|||dragon fruit|fruit\n            Getrocknete Cranberrys|||dried cranberries\n            Getrocknete Mango|||dried mango\n            Apfelringe|||dried apple rings|fruit\n            Tamarinde|||tamarind|fruit\n        '), shelf(this, 'Kr\xE4uter & Gew\xFCrze', 'Herbs & spices', "\n            Basilikum|||basil\n            Petersilie|||parsley\n            Schnittlauch|||chives\n            Koriander|||cilantro\n            Dill|||dill\n            Minze|||mint\n            Thymian|||thyme\n            Rosmarin|||rosemary\n            Oregano|||oregano\n            Salbei|||sage\n            Lorbeerbl\xE4tter|||bay leaves\n            Kr\xE4utermischung|||mixed herbs\n            Salz|||salt\n            Schwarzer Pfeffer|||black pepper\n            Paprikapulver|||paprika powder\n            Currypulver|||curry powder\n            Kreuzk\xFCmmel|||cumin\n            Zimt|||cinnamon\n            Kurkuma|||turmeric\n            Muskatnuss|||nutmeg\n            Chiliflocken|||chili flakes\n            Garam Masala|||garam masala\n            Gem\xFCsebr\xFChe|Gem\xFCsebouillon|Gem\xFCsesuppe W\xFCrfel|vegetable stock\n            W\xFCrzmischung|Aromat||seasoning spice\n            Majoran|||marjoram\n            Estragon|||tarragon\n            Kerbel|||chervil|herbs\n            Bohnenkraut|||savory herb|herbs\n            Thai-Basilikum|||thai basil\n            Zitronengras|||lemongrass|herbs\n            Kaffirlimettenbl\xE4tter|||kaffir leaves|herbs\n            Currybl\xE4tter|||curry leaves|herbs\n            Kr\xE4uter der Provence|||herbes de provence\n            Italienische Kr\xE4uter|||italian herbs\n            Liebst\xF6ckel|||lovage|herbs\n            Zitronenmelisse|||balm herb|herbs\n            Wei\xDFer Pfeffer|||white pepper spice|spices\n            Meersalz|||sea salt\n            Kr\xE4utersalz|||herb-seasoned salt|spices\n            Ger\xE4uchertes Paprikapulver|||smoked paprika|spices\n            Scharfes Paprikapulver|||hot paprika powder|spices\n            Cayennepfeffer|||cayenne pepper\n            K\xFCmmel|||caraway|spices\n            Korianderk\xF6rner|||coriander seed spice|spices\n            Fenchelsamen|||fennel seed spice|spices\n            Kardamom|||cardamom|spices\n            Gew\xFCrznelken|||cloves|spices\n            Sternanis|||star anise|spices\n            Piment|||allspice|spices\n            Wacholderbeeren|||juniper|spices\n            Safran|||saffron|spices\n            Sumach|||sumac|spices\n            Zatar|||za'atar|spices\n            Ras el Hanout|||ras el hanout|spices\n            Berbere|||berbere|spices\n            Bockshornklee|||fenugreek|spices\n            Schwarzk\xFCmmel|||nigella|spices\n            Senfk\xF6rner|||mustard seeds|spices\n            F\xFCnf-Gew\xFCrze-Pulver|||five-spice|spices\n            Tandoori-Gew\xFCrz|||tandoori spice|spices\n            Taco-Gew\xFCrz|||taco spice|spices\n            Falafel-Gew\xFCrz|||kofta spice|spices\n            Raclette-Gew\xFCrz|||raclette-style seasoning|spices\n            Knoblauchpulver|||garlic powder|spices\n            Zwiebelpulver|||onion powder|spices\n            Ingwerpulver|||ground dried ginger|spices\n            Hefeflocken|||nutritional yeast|spices\n            Fleur de Sel|||fleur de sel|spices\n            Kala Namak|||kala namak|spices\n            Lebkuchengew\xFCrz|||gingerbread spice|spices\n        "), shelf(this, 'Milch, K\xE4se & Eier', 'Dairy & eggs', "\n            Milch|||milk\n            Buttermilch|||buttermilk\n            Schlagsahne|Vollrahm|Schlagobers|whipping cream\n            Kochsahne|Halbrahm|Kochobers|cooking cream\n            Saucenrahm|Saucenhalbrahm||cooking cream for sauces\n            Saure Sahne|Saurer Halbrahm|Sauerrahm|sour cream\n            Cr\xE8me fra\xEEche|||cr\xE8me fra\xEEche\n            Schmand|||sour cream (thick)\n            Butter|||butter\n            Joghurt|Joghurt nature||plain yogurt\n            Griechischer Joghurt|||greek yogurt\n            Quark|||quark\n            Skyr|||skyr\n            H\xFCttenk\xE4se|||cottage cheese\n            Frischk\xE4se|||cream cheese\n            Kefir|||kefir\n            Gouda|||gouda\n            Emmentaler|||emmental\n            Gruy\xE8re|||gruy\xE8re\n            Appenzeller|||appenzeller\n            Bergk\xE4se|||mountain cheese\n            Raclettek\xE4se|||raclette cheese\n            Fondue-Mischung|Fondue moiti\xE9-moiti\xE9||fondue cheese\n            Reibk\xE4se|||grated cheese\n            Parmesan|||parmesan\n            Sbrinz|||sbrinz\n            Mozzarella|||mozzarella\n            Burrata|||burrata\n            Feta|||feta\n            Ziegenk\xE4se|||goat cheese\n            Mascarpone|||mascarpone\n            Ricotta|||ricotta\n            Halloumi|||halloumi\n            Paneer|||paneer\n            Eier|||eggs\n            Laktosefreie Milch|||lactose-free milk\n            Kondensmilch|||condensed milk|milk\n            Milchpulver|||milk powder|milk\n            Kaffeerahm|||coffee cream|cream\n            Mascarponecreme|||mascarpone cream dessert\n            Butterschmalz|Bratbutter||clarified butter\n            Kr\xE4uterbutter|||herb butter|butter\n            Fruchtjoghurt|||fruit yogurt\n            Ayran|||ayran yogurt drink|yogurt\n            Kr\xE4uterquark|||herb quark|quark\n            Tilsiter|||tilsiter cheese\n            Vacherin|||vacherin\n            T\xEAte de Moine|||t\xEAte de moine\n            Brie|||brie|cheese\n            Camembert|||camembert|cheese\n            Gorgonzola|||gorgonzola|cheese\n            Roquefort|||roquefort|cheese\n            Cheddar|||cheddar\n            Manchego|||manchego|cheese\n            Edamer|||edam|cheese\n            Butterk\xE4se|||butter cheese|cheese\n            Provolone|||provolone|cheese\n            Scamorza|||scamorza|cheese\n            Schmelzk\xE4se|||processed cheese\n            Comt\xE9|||comt\xE9|cheese\n            Limburger|||limburger|cheese\n            Pecorino|||pecorino\n            Grana Padano|||grana padano\n            B\xFCffelmozzarella|||buffalo mozzarella\n            Mini-Mozzarella|||mini mozzarella balls\n            Hirtenk\xE4se|||shepherd's feta\n            Grillk\xE4se|||grilling halloumi|halloumi\n            Wachteleier|||quail eggs\n            Vanillepudding|Vanillecreme||vanilla custard with milk|milk\n        "), shelf(this, 'Fleisch frisch', 'Fresh meat', "\n            Rinderhackfleisch|Rindshackfleisch|Rindsfaschiertes|minced beef|mince\n            Gemischtes Hackfleisch|Gehacktes gemischt|Gemischtes Faschiertes|mixed minced meat|mince\n            Schweinehackfleisch|Schweinsgehacktes|Schweinsfaschiertes|minced pork|mince\n            Lammhackfleisch|Lammgehacktes|Lammfaschiertes|minced lamb|mince\n            Kalbshackfleisch|Kalbsgehacktes|Kalbsfaschiertes|minced veal|mince\n            Rindersteak|Rindsteak|Rindersteak|beef steak|beef\n            Entrec\xF4te|||sirloin steak|beef\n            Ribeye-Steak|||rib-eye steak|beef\n            Rumpsteak|||rump steak|beef\n            Rinderfilet|Rindsfilet|Rindsfilet|beef fillet|beef\n            Roastbeef|||roast beef|beef\n            Rindergulasch|Rindsvoressen|Rindsgulasch|diced beef|beef\n            Rindergeschnetzeltes|Rindsgeschnetzeltes|Rindsgeschnetzeltes|beef strips|beef\n            Rinderbraten|Rindsbraten|Rindsbraten|beef joint|beef\n            Rinderrouladen|Rindspl\xE4tzli|Rindsrouladen|beef slices for roulades|beef\n            Suppenfleisch|Siedfleisch|Rindfleisch zum Kochen|boiling beef|beef\n            Tafelspitz|||beef rump cap|beef\n            Rinderbeinscheibe|Rindsbeinscheibe|Rindsbeinscheibe|beef shin|beef\n            Ochsenschwanz|||oxtail|beef\n            Rinderbrust|Rindsbrust|Rindsbrust|beef brisket|beef\n            Beefburger|Rindsburger|Beefburger|beef burgers|mince\n            Kalbsschnitzel|Kalbspl\xE4tzli|Kalbsschnitzel|veal escalopes|veal\n            Kalbsgeschnetzeltes|||veal strips|veal\n            Kalbskotelett|||veal chop|veal\n            Kalbsbraten|||veal roast|veal\n            Kalbshaxe|Kalbshaxen|Kalbsstelze|veal shank|veal\n            Kalbsleber|Kalbsleberli|Kalbsleber|calf's liver|veal\n            Kalbsfilet|||veal fillet|veal\n            Schweineschnitzel|Schweinspl\xE4tzli|Schweinsschnitzel|pork escalopes|pork\n            Schweinekotelett|Schweinskotelett|Schweinskotelett|pork chop|pork\n            Schweinefilet|Schweinsfilet|Schweinslungenbraten|pork fillet|pork\n            Schweinegeschnetzeltes|Schweinsgeschnetzeltes|Schweinsgeschnetzeltes|pork strips|pork\n            Schweinegulasch|Schweinsvoressen|Schweinsgulasch|diced pork|pork\n            Schweinebraten|Schweinsbraten|Schweinsbraten|pork joint|pork\n            Schweinenacken|Schweinshals|Schopfbraten|pork neck|pork\n            Schweineschulter|Schweinsschulter|Schweinsschulter|pork shoulder|pork\n            Schweinebauch|Schweinsbauch|Schweinsbauch|pork belly|pork\n            Spareribs|||spare ribs|pork\n            Schweinshaxe|Schweinshaxen|Schweinsstelze|pork knuckle|pork\n            Lammkoteletts|||lamb chops|lamb\n            Lammkeule|Lammgigot|Lammkeule|leg of lamb|lamb\n            Lammfilet|Lammnierst\xFCck|Lammfilet|lamb fillet|lamb\n            Lammgulasch|Lammvoressen|Lammgulasch|diced lamb|lamb\n            Lammhaxe|Lammhaxen|Lammstelze|lamb shank|lamb\n            Lammracks|||rack of lamb|lamb\n            Rehragout|Rehpfeffer|Rehragout|venison stew meat|game\n            Rehr\xFCcken|||saddle of venison|game\n            Rehschnitzel|||venison escalopes|game\n            Hirschragout|Hirschpfeffer|Hirschragout|diced red deer|game\n            Hirschentrec\xF4te|||red deer steak|game\n            Wildschweinbraten|||wild boar roast|game\n            Kaninchen|||rabbit|game\n        "), shelf(this, 'Gefl\xFCgel', 'Poultry', '\n            H\xE4hnchenbrust|Pouletbrust|H\xFChnerbrust|chicken breast|chicken\n            H\xE4hnchenschenkel|Pouletschenkel|H\xFChnerkeule|chicken thighs|chicken\n            H\xE4hnchenunterkeulen|Poulet-Drumsticks|H\xFChnerunterkeulen|chicken drumsticks|chicken\n            H\xE4hnchenfl\xFCgel|Pouletfl\xFCgeli|H\xFChnerfl\xFCgel|chicken wings|chicken\n            Ganzes H\xE4hnchen|Ganzes Poulet|Ganzes Huhn|whole chicken|chicken\n            H\xE4hnchengeschnetzeltes|Pouletgeschnetzeltes|H\xFChnergeschnetzeltes|chicken strips|chicken\n            H\xE4hnchen-Innenfilets|Poulet-Innenfilets|H\xFChnerfilets|chicken tenders|chicken\n            H\xE4hnchenspie\xDFe|Pouletspiessli|H\xFChnerspie\xDFe|chicken skewers|chicken\n            H\xE4hnchenhackfleisch|Pouletgehacktes|H\xFChnerfaschiertes|minced chicken|mince\n            Suppenhuhn|||boiling hen|chicken\n            H\xE4hnchenleber|Pouletleberli|H\xFChnerleber|chicken livers|chicken\n            Putenbrust|Trutenbrust|Putenbrust|turkey breast|turkey\n            Putenschnitzel|Trutenschnitzel|Putenschnitzel|turkey escalopes|turkey\n            Putengeschnetzeltes|Trutengeschnetzeltes|Putengeschnetzeltes|turkey strips|turkey\n            Putenkeule|Trutenschenkel|Putenkeule|turkey leg|turkey\n            Putenhackfleisch|Trutengehacktes|Putenfaschiertes|minced turkey|mince\n            Entenbrust|||duck breast|duck\n            Entenkeulen|Entenschenkel|Entenkeulen|duck legs|duck\n            Ganze Ente|||whole duck|duck\n            G\xE4nsebrust|Gansbrust|Ganslbrust|goose breast|duck\n            G\xE4nsekeule|Gansschenkel|Ganslhaxe|goose leg|duck\n            Wachteln|||quails|chicken\n            Perlhuhn|||guinea fowl|chicken\n        '), shelf(this, 'Wurst & Aufschnitt', 'Sausages & cold cuts', '\n            Bratwurst|||bratwurst|sausage\n            Kalbsbratwurst|||veal bratwurst|sausage\n            N\xFCrnberger Rostbratw\xFCrstchen|Schweinsbratw\xFCrstli|Rostbratw\xFCrstel|small pork sausages|sausage\n            Wiener W\xFCrstchen|Wienerli|Frankfurter|wieners|sausage\n            Cervelat|||cervelat sausage|sausage\n            Bockwurst|||bockwurst|sausage\n            Wei\xDFwurst|||Bavarian white sausage|sausage\n            Currywurst|||currywurst|sausage\n            Gefl\xFCgelw\xFCrstchen|Gefl\xFCgelwienerli|Gefl\xFCgelw\xFCrstel|poultry sausages|sausage\n            Merguez|||merguez|sausage\n            Salsiccia|||salsiccia|sausage\n            Chipolata|||chipolata|sausage\n            Leberk\xE4se|Fleischk\xE4se|Leberk\xE4se|meatloaf (leberk\xE4se)|sausage\n            Lyoner|||lyoner sausage|sausage\n            Fleischwurst|||fleischwurst (cooked sausage)|sausage\n            Mortadella|||mortadella|sausage\n            Leberwurst|||liver sausage|sausage\n            Teewurst|||teewurst spread|sausage\n            Mettwurst|||mettwurst|sausage\n            Blutwurst|Blutwurst|Blunzen|black pudding|sausage\n            Kochschinken|Hinterschinken|Beinschinken|cooked ham|ham\n            Putenbrustaufschnitt|Trutenbrust-Aufschnitt|Putenbrustschinken|sliced turkey ham|ham\n            H\xE4hnchenbrustaufschnitt|Pouletbrust-Aufschnitt|H\xFChnerbrustschinken|sliced chicken breast|ham\n            Aufschnitt|||assorted cold cuts|sausage\n            Fleischpastete|P\xE2t\xE9|Fleischpastete|p\xE2t\xE9|sausage\n            S\xFClze|||brawn|sausage\n        '), shelf(this, 'Ger\xE4uchert & getrocknet', 'Smoked & dried meat', "\n            R\xE4ucherspeck|Bratspeck|Bauchspeck|smoked bacon|bacon\n            Speckw\xFCrfel|Speckw\xFCrfeli|Speckw\xFCrfel|diced bacon|bacon\n            Fr\xFChst\xFCcksspeck|||streaky bacon|bacon\n            Pancetta|||pancetta|bacon\n            Guanciale|||guanciale|bacon\n            Rohschinken|||dry-cured ham|ham\n            Parmaschinken|||Parma ham|ham\n            Serrano-Schinken|||serrano ham|ham\n            Schwarzw\xE4lder Schinken|||Black Forest ham|ham\n            R\xE4ucherschinken|Bauernschinken|Geselchtes|smoked ham|ham\n            B\xFCndnerfleisch|||air-dried beef (B\xFCndnerfleisch)|ham\n            Mostbr\xF6ckli|||mostbr\xF6ckli dried beef|ham\n            Bresaola|||bresaola|ham\n            Coppa|||coppa|ham\n            Salami|||salami|sausage\n            Salametti|||small salami|sausage\n            Salsiz|||salsiz|sausage\n            Landj\xE4ger|||landj\xE4ger|sausage\n            Chorizo|||chorizo|sausage\n            'Nduja|||'nduja|sausage\n            Cabanossi|||cabanossi|sausage\n            Rauchwurst|Saucisson|Selchwurst|smoked sausage|sausage\n            Kasseler|Rippli|Selchkarree|smoked pork loin|pork\n            Kochspeck|||boiling bacon|bacon\n            R\xE4ucherlachsforelle|Ger\xE4ucherte Lachsforelle||smoked salmon trout|fish\n            Ger\xE4ucherte Entenbrust|||smoked duck breast|duck\n            Beef Jerky|||beef jerky|beef\n        "), shelf(this, 'Fisch & Meeresfr\xFCchte frisch', 'Fresh fish & seafood', '\n            Lachsfilet|||salmon fillet|salmon\n            Ganzer Lachs|||whole salmon|salmon\n            Thunfischsteak|||tuna steak|tuna\n            Kabeljaufilet|Kabeljau-R\xFCckenfilet|Kabeljaufilet|cod fillet|fish\n            Forelle|||trout|fish\n            Lachsforelle|||salmon trout|fish\n            Zander|||pikeperch|fish\n            Egli|Eglifilets|Barschfilets|perch fillets|fish\n            Felchen|Felchenfilets|Renken|whitefish fillets|fish\n            Saibling|||char|fish\n            Karpfen|||carp|fish\n            Hecht|||pike|fish\n            Seelachs|||pollock|fish\n            Rotbarsch|||redfish|fish\n            Schellfisch|||haddock|fish\n            Heilbutt|||halibut|fish\n            Seezunge|||sole|fish\n            Scholle|||plaice|fish\n            Steinbutt|||turbot|fish\n            Seeteufel|||monkfish|fish\n            Dorade|||sea bream|fish\n            Wolfsbarsch|||sea bass|fish\n            Pangasius|||pangasius|fish\n            Tilapia|||tilapia|fish\n            Makrele|||mackerel|fish\n            Frische Sardinen|||fresh sardines|fish\n            Hering|||herring|fish\n            Garnelen|Crevetten||shrimp|shrimp\n            Riesengarnelen|Riesencrevetten||king prawns|shrimp\n            Scampi|||scampi|shrimp\n            Hummer|||lobster|shrimp\n            Krebsfleisch|||crab meat|shrimp\n            Flusskrebse|||crayfish|shrimp\n            Miesmuscheln|||mussels|mussels\n            Venusmuscheln|Vongole||clams|mussels\n            Jakobsmuscheln|||scallops|mussels\n            Austern|||oysters|mussels\n            Tintenfisch|||squid|squid\n            Calamari-Tuben|||calamari tubes|squid\n            Oktopus|Pulpo||octopus|squid\n            Fischrogen|||fish roe|fish\n        '), shelf(this, 'Fisch ger\xE4uchert & Konserven', 'Smoked & tinned fish', '\n            R\xE4ucherlachs|||smoked salmon|salmon\n            Graved Lachs|||gravlax|salmon\n            Stremellachs|||hot-smoked salmon|salmon\n            R\xE4ucherforelle|Ger\xE4ucherte Forellenfilets||smoked trout|fish\n            R\xE4uchermakrele|||smoked mackerel|fish\n            R\xE4ucheraal|||smoked eel|fish\n            B\xFCckling|||kippers|fish\n            Thunfisch (Dose)|Thon (Dose)||tinned tuna|tuna\n            Thunfisch in \xD6l|Thon in \xD6l||tuna in oil|tuna\n            Lachs (Dose)|||tinned salmon|salmon\n            Sardinen (Dose)|||tinned sardines|fish\n            Makrele (Dose)|||tinned mackerel|fish\n            Sardellenfilets|||anchovy fillets|fish\n            Sardellenpaste|||anchovy paste|fish\n            Hering in Tomatensauce|||herring in tomato sauce|fish\n            Matjes|||matjes herring|fish\n            Rollmops|||rollmops|fish\n            Muscheln (Glas)|||mussels in a jar|mussels\n            Kaviar|||caviar|fish\n            Surimi|||surimi crab sticks|fish\n            Stockfisch|||dried cod|fish\n            Fischb\xE4llchen|||fish balls|fish\n        '), shelf(this, 'Fleisch & Fisch tiefgek\xFChlt und fertig', 'Frozen & ready meat and fish', '\n            Fischst\xE4bchen|Fischst\xE4bli||fish fingers|fish\n            Backfisch|Fischknusperli||battered fish|fish\n            Schlemmerfilet|||frozen fish bake|fish\n            Seelachs (tiefgek\xFChlt)|||frozen pollock|fish\n            Lachsfilet (tiefgek\xFChlt)|||frozen salmon fillet|salmon\n            Kabeljau (tiefgek\xFChlt)|||frozen cod|fish\n            Garnelen (tiefgek\xFChlt)|Crevetten (tiefgek\xFChlt)||frozen shrimp|shrimp\n            Meeresfr\xFCchtemischung|||mixed seafood|shrimp\n            Tintenfischringe|||squid rings|squid\n            H\xE4hnchennuggets|Chicken Nuggets|H\xFChnernuggets|chicken nuggets|chicken\n            H\xE4hnchenbrust (tiefgek\xFChlt)|Pouletbrust (tiefgek\xFChlt)|H\xFChnerbrust (tiefgek\xFChlt)|frozen chicken breast|chicken\n            Panierte H\xE4hnchenschnitzel|Panierte Pouletschnitzel|Panierte H\xFChnerschnitzel|breaded chicken escalopes|chicken\n            Chicken Wings (tiefgek\xFChlt)|||frozen chicken wings|chicken\n            Panierte Schnitzel|||breaded pork escalopes|pork\n            Cordon bleu|||cordon bleu|pork\n            Hackb\xE4llchen|Hackb\xE4llchen|Faschierte B\xE4llchen|meatballs|mince\n            Frikadellen|Hackt\xE4tschli|Faschierte Laibchen|meat patties|mince\n            Burger-Patties (tiefgek\xFChlt)|||frozen burger patties|mince\n            Cevapcici|||cevapcici|mince\n            Hackfleisch (tiefgek\xFChlt)|Gehacktes (tiefgek\xFChlt)|Faschiertes (tiefgek\xFChlt)|frozen minced meat|mince\n            D\xF6nerfleisch|Kebabfleisch||doner kebab meat|beef\n            Gyrosfleisch|||gyros meat|pork\n            Pulled Pork|||pulled pork|pork\n            Pulled Chicken|||pulled chicken|chicken\n            Grillh\xE4hnchen|Grillpoulet|Grillhendl|rotisserie chicken|chicken\n            Mariniertes H\xE4hnchen|Mariniertes Poulet|Mariniertes Huhn|marinated chicken|chicken\n            Marinierte Steaks|||marinated pork steaks|pork\n            Corned Beef|||corned beef|beef\n            Fr\xFChst\xFCcksfleisch (Dose)|||luncheon meat (tin)|ham\n            Gulasch (Dose)|||tinned goulash|beef\n            W\xFCrstchen (Glas)|Wienerli (Glas)|W\xFCrstel (Glas)|sausages in a jar|sausage\n            H\xFChnersuppe (Dose)|Pouletsuppe (Dose)||tinned chicken soup|chicken\n            Bolognese-Sauce|||bolognese sauce|mince\n            Lasagne Bolognese|||beef lasagne|readymeal\n            Fleischravioli (Dose)|||tinned meat ravioli|readymeal\n            Salamipizza|||salami pizza|readymeal\n            Sushi|||sushi|readymeal\n        '), shelf(this, 'Pflanzliche Alternativen', 'Plant-based', '\n            Tofu natur|Tofu nature||plain tofu\n            R\xE4uchertofu|||smoked tofu\n            Seidentofu|||silken tofu\n            Tempeh|||tempeh\n            Seitan|||seitan\n            Veganes Hack|Vegi-Hack|Veganes Faschiertes|vegan mince\n            Veganes Geschnetzeltes|Vegi-Geschnetzeltes||vegan strips\n            Vegane H\xE4hnchenst\xFCcke|Vegi-Poulet||vegan chicken\n            Veggie-Burger|Vegi-Burger||veggie burger\n            Veggie-Nuggets|Vegi-Nuggets||veggie nuggets\n            Vegane W\xFCrstchen|Vegi-W\xFCrstli|Vegane W\xFCrstel|vegan sausages\n            Vegane Schnitzel|Vegi-Schnitzel||vegan schnitzel\n            Sojaschnetzel|||soy chunks\n            Falafel|||falafel\n            Haferdrink|||oat drink\n            Sojadrink|||soy drink\n            Mandeldrink|||almond drink\n            Reisdrink|||rice drink\n            Kokosdrink|||coconut drink|plantmilk\n            Hafer Cuisine|Haferrahm||oat cream|cream\n            Soja Cuisine|||soya cuisine\n            Sojajoghurt|||soy yogurt\n            Kokosjoghurt|||coconut yogurt|yogurt\n            Veganer Frischk\xE4se|||vegan cream cheese\n            Veganer K\xE4se|||vegan cheese\n            Margarine|||margarine\n            Vegane Mayonnaise|||vegan mayo\n            Marinierter Tofu|||marinated tofu\n            Tofu mit Kr\xE4utern|Kr\xE4utertofu||herb tofu|tofu\n            Veganer Aufschnitt|Vegi-Aufschnitt||vegan deli slices|meatalt\n            Veganer Speck|Vegi-Speck||plant-based bacon|meatalt\n            Vegane Fischst\xE4bchen|Vegi-Fischst\xE4bli||plant-based fish fingers|meatalt\n            Vegane Cordon bleus|Vegi-Cordon-bleu||plant-based cordon bleu|meatalt\n            Vegane Hackb\xE4llchen|Vegi-B\xE4llchen||plant-based meatballs|meatalt\n            Vegane Bratwurst|Vegi-Bratwurst||plant-based bratwurst|meatalt\n            Cervelat vegetarisch|Vegi-Cervelat||plant-based cervelat|meatalt\n            Vegetarischer D\xF6ner|Vegi-Kebab||plant-based kebab|meatalt\n            Quorn-St\xFCcke|||quorn pieces|meatalt\n            Lupinenschnitzel|||lupin schnitzel|meatalt\n            Dinkeldrink|||spelt drink|plantmilk\n            Cashewdrink|||cashew drink|plantmilk\n            Erbsendrink|||pea drink|plantmilk\n            Haferjoghurt|||oat-based yogurt|yogurt\n            Veganer Feta|||vegan feta\n            Veganer Mozzarella|||vegan mozzarella|mozzarella\n            Veganer Parmesan|||vegan parmesan\n            Vegane Sahne|Veganer Rahm|Veganes Obers|vegan cream|cream\n            Ei-Ersatz|||egg replacer|-\n        '), shelf(this, 'Nudeln, Reis & Getreide', 'Pasta, rice & grains', '\n            Spaghetti|||spaghetti\n            Vollkornspaghetti|||wholemeal spaghetti\n            Makkaroni|H\xF6rnli||macaroni\n            Penne|||penne\n            Fusilli|||fusilli\n            Tagliatelle|||tagliatelle\n            Lasagnebl\xE4tter|||lasagna sheets\n            Ravioli|||ravioli\n            Tortellini|||tortellini\n            Sp\xE4tzle|Sp\xE4tzli|Nockerl|sp\xE4tzle\n            Kn\xF6pfle|Kn\xF6pfli||kn\xF6pfli\n            Gnocchi|||gnocchi\n            Mie-Nudeln|||egg noodles (mie)\n            Reisnudeln|||rice noodles\n            Glasnudeln|||glass noodles\n            Udon-Nudeln|||udon noodles\n            Risottoreis|||risotto rice\n            Basmatireis|||basmati rice\n            Jasminreis|||jasmine rice\n            Vollkornreis|||brown rice\n            Milchreis|||rice pudding rice\n            Polenta|Polenta / Bramata||polenta\n            Couscous|||couscous\n            Quinoa|||quinoa\n            Bulgur|||bulgur\n            Haferflocken|||rolled oats\n            Mehl|||flour\n            Dinkelmehl|||spelt flour\n            Speisest\xE4rke|Maizena||cornstarch\n            Paniermehl|||breadcrumbs\n            Linguine|||linguine|pasta\n            Bucatini|||bucatini|pasta\n            Farfalle|||farfalle\n            Rigatoni|||rigatoni\n            Orecchiette|||orecchiette\n            Conchiglie|||conchiglie|pasta\n            Pappardelle|||pappardelle|pasta\n            Cannelloni|||cannelloni\n            Orzo|Orzo / Risoni||orzo|pasta\n            Suppennudeln|||soup pasta\n            Eiernudeln|||egg pasta|pasta\n            Frische Pasta|||fresh pasta\n            Vollkornnudeln|||wholemeal pasta\n            Linsennudeln|||red pulse pasta|pasta\n            Glutenfreie Nudeln|||gluten-free pasta\n            Schupfnudeln|||finger-shaped sp\xE4tzle|spaetzle\n            Ramen-Nudeln|||ramen|noodles\n            Soba-Nudeln|||soba|noodles\n            Reispapier|||rice paper|noodles\n            Langkornreis|||long-grain rice\n            Sushireis|||sushi rice\n            Wildreis|||wild rice\n            Roter Reis|||red rice\n            Schwarzer Reis|||black rice\n            Express-Reis|||microwave rice|rice\n            Hirse|||millet|quinoa\n            Buchweizen|||buckwheat|oats\n            Gerste|Rollgerste|Rollgerste|pearl barley|oats\n            Gr\xFCnkern|||green spelt|oats\n            Dinkelk\xF6rner|||spelt grains|oats\n            Freekeh|||freekeh|bulgur\n            Amaranth|||amaranth|quinoa\n            Ebly|||tender wheat|oats\n            Perlcouscous|||pearl couscous|couscous\n            Grie\xDF|Griess||semolina|flour\n            Vollkornmehl|||wholemeal flour\n            Roggenmehl|||rye flour\n            Ruchmehl|||swiss dark flour\n            Zopfmehl|||bread flour|flour\n            Kn\xF6pflimehl|||sp\xE4tzle flour|flour\n            Buchweizenmehl|||buckwheat flour|flour\n            Kichererbsenmehl|||chickpea flour|flour\n            Mandelmehl|||almond flour|flour\n            Reismehl|||rice flour|flour\n            Maismehl|||cornmeal|polenta\n            Kartoffelst\xE4rke|||potato starch|flour\n            Haferkleie|||oat bran\n            Panko|||panko|bread\n        '), shelf(this, 'Brot & Backwaren', 'Bread & bakery', '\n            Brot|||bread\n            Vollkornbrot|||wholemeal bread\n            Br\xF6tchen|Weggli|Semmeln|bread rolls\n            Hefezopf|Zopf|Striezel|plaited bread|bread\n            Croissants|Gipfeli|Kipferl|croissants\n            Toastbrot|||toast bread\n            Baguette|||baguette\n            Fladenbrot|||flatbread\n            Pita|||pita bread\n            Naan|||naan bread\n            Tortillas|||tortillas\n            Kn\xE4ckebrot|||crispbread\n            Cracker|||crackers\n            Grissini|||grissini\n            Roggenbrot|||rye bread\n            Dinkelbrot|||spelt bread|bread\n            Sauerteigbrot|||sourdough bread\n            Ruchbrot|||swiss dark bread\n            Eiwei\xDFbrot|||protein bread|bread\n            Pumpernickel|||pumpernickel bread|bread\n            Ciabatta|||ciabatta|bread\n            Focaccia|||focaccia|bread\n            Burgerbr\xF6tchen|Hamburgerbr\xF6tli|Burger-Buns|burger buns|bread\n            Hotdog-Br\xF6tchen|Hotdog-Br\xF6tli||hot dog buns|bread\n            Laugenbrezeln|Laugenbrezel|Laugenbrezen|pretzels|bread\n            Laugenbr\xF6tchen|Silserli|Laugenweckerl|lye bread rolls|bread\n            Bagels|||bagels\n            Zwieback|||zwieback\n            Reiswaffeln|||puffed rice cakes|bread\n            Maiswaffeln|||puffed corn cakes|bread\n            Taco-Schalen|||taco shells|tortilla\n            Tortilla-Chips|||tortilla chips|tortilla\n            D\xFCr\xFCm-Fladen|||d\xFCr\xFCm wraps|tortilla\n            Cro\xFBtons|||croutons|bread\n        '), shelf(this, 'H\xFClsenfr\xFCchte & Konserven', 'Pulses & tins', '\n            Kichererbsen|||chickpeas\n            Rote Linsen|||red lentils\n            Braune Linsen|||brown lentils\n            Beluga-Linsen|||beluga lentils\n            Kidneybohnen|||kidney beans\n            Wei\xDFe Bohnen|Weisse Bohnen||white beans\n            Schwarze Bohnen|||black beans\n            Edamame|||edamame\n            Mais aus der Dose|Mais (Dose)||canned sweetcorn\n            Erbsen & M\xF6hren|Erbsli & R\xFCebli|Erbsen & Karotten|peas & carrots|vegmix\n            Gehackte Tomaten|Pelati||canned tomatoes\n            Passata|||passata\n            Tomatenmark|Tomatenp\xFCree||tomato paste\n            Getrocknete Tomaten|||sundried tomatoes\n            Tomatensauce|Tomatensauce / Sugo||tomato sauce|tomatocan\n            Kokosmilch|||coconut milk\n            Kokoscreme|Kokosrahm||coconut cream\n            Oliven|||olives\n            Kapern|||capers\n            Essiggurken|Essiggurken / Cornichons|Gurkerl|pickles\n            Artischockenherzen|||artichoke hearts\n            Ananas aus der Dose|Ananas (Dose)||canned pineapple\n            Apfelmus|||apple sauce\n            Hummus|||hummus\n            Ajvar|||ajvar\n            Gr\xFCne Linsen|||green lentils\n            Berglinsen|||mountain lentils\n            Gelbe Linsen|||yellow lentils\n            Linsen aus der Dose|Linsen (Dose)||canned lentils\n            Getrocknete Kichererbsen|||dried chickpeas\n            Borlottibohnen|||borlotti beans\n            Cannellini-Bohnen|||cannellini beans\n            Mungbohnen|||mung beans\n            Limabohnen|||lima beans\n            Pintobohnen|||pinto beans\n            Gebackene Bohnen|Baked Beans||baked beans|beans\n            Refried Beans|||refried beans\n            Chilibohnen|||beans in chilli sauce\n            Getrocknete Erbsen|||dried split peas\n            Sch\xE4ltomaten|||peeled canned tomatoes|tomatocan\n            Kirschtomaten aus der Dose|Cherrytomaten (Dose)||tinned cherry canned tomatoes|tomatocan\n            Sauerkraut|||sauerkraut|pickles\n            Rotkohl aus dem Glas|Rotkraut (Glas)||jarred red cabbage\n            Rote Bete vakuumiert|Randen gekocht|Rote R\xFCben gekocht|cooked beetroot\n            Pilze aus der Dose|Champignons (Dose)||tinned mushrooms\n            Ger\xF6stete Paprika|Peperoni im Glas||roasted peppers in a jar|pepper\n            Silberzwiebeln|||pickled silverskins|pickles\n            Pfirsiche aus der Dose|Pfirsiche (Dose)||canned peaches\n            Birnen aus der Dose|Birnen (Dose)||canned pears\n            Palmherzen|||hearts of palm|vegmix\n            Bambussprossen|||bamboo shoots|vegmix\n            Wasserkastanien|||water chestnuts|vegmix\n            Kimchi|||kimchi|pickles\n            Weinbl\xE4tter|||vine leaves|vegmix\n            Maroni|Marroni||chestnuts|nuts\n        '), shelf(this, 'Saucen, \xD6l & Essig', 'Sauces, oil & vinegar', '\n            Sojasauce|||soy sauce\n            Teriyakisauce|||teriyaki sauce\n            Sweet-Chili-Sauce|||sweet chili sauce\n            Rote Currypaste|||red curry paste\n            Gr\xFCne Currypaste|||green curry paste\n            Pesto|Pesto alla genovese||pesto\n            Pesto rosso|||red pesto\n            Senf|||mustard\n            Ketchup|||ketchup\n            Mayonnaise|||mayonnaise\n            Salatdressing|Salatsauce||salad dressing\n            Oliven\xF6l|||olive oil\n            Raps\xF6l|||rapeseed oil\n            Sonnenblumen\xF6l|||sunflower oil\n            Sesam\xF6l|||sesame oil\n            Balsamico|||balsamic vinegar\n            Wei\xDFweinessig|Weissweinessig||white wine vinegar\n            Apfelessig|||cider vinegar\n            Tamari|||tamari\n            S\xFC\xDFe Sojasauce|||kecap manis soy|soy\n            Vegane Austernsauce|||mushroom sauce, oyster style|soy\n            Hoisinsauce|||hoisin|soy\n            Misopaste|||miso paste|soy\n            Sriracha|||sriracha|chili\n            Sambal Oelek|||sambal oelek|chili\n            Harissa|||harissa|chili\n            Gochujang|||gochujang|chili\n            Tabasco|||tabasco|chili\n            Wasabi|||wasabi|radish\n            Gelbe Currypaste|||yellow curry paste\n            Tikka-Masala-Sauce|||tikka masala curry sauce|curry\n            Currysauce|||curry sauce\n            Barbecuesauce|BBQ-Sauce||bbq sauce|ketchup\n            Cocktailsauce|||cocktail sauce|mayo\n            Tatarsauce|||tartare sauce|mayo\n            Aioli|||aioli\n            Sauce Hollandaise|||hollandaise|mayo\n            Erdnusssauce|||satay peanut sauce|nuts\n            Dijon-Senf|||dijon\n            K\xF6rniger Senf|||wholegrain mustard\n            S\xFC\xDFer Senf|||sweet mustard\n            Mango-Chutney|||mango chutney|jam\n            Salsa|||salsa|tomatocan\n            Arrabbiata-Sauce|||arrabbiata sauce|tomatocan\n            Bratensauce|||vegetarian gravy|stock\n            Kokos\xF6l|||coconut oil|oil\n            Erdnuss\xF6l|||groundnut cooking oil|oil\n            Walnuss\xF6l|Baumnuss\xF6l||walnut cooking oil|oil\n            K\xFCrbiskern\xF6l||Kern\xF6l|pumpkin seed cooking oil|oil\n            Lein\xF6l|||linseed cooking oil|oil\n            Brat\xF6l|||frying oil|oil\n            Reisessig|||rice vinegar\n            Rotweinessig|||red wine vinegar|vinegar\n            Balsamico-Creme|||balsamic glaze\n            Fl\xFCssigrauch|||liquid smoke|spices\n            Hefeextrakt|Cenovis||yeast extract|stock\n        '), shelf(this, 'Backen, S\xFC\xDFes & Fr\xFChst\xFCck', 'Baking, sweets & breakfast', '\n            Zucker|||sugar\n            Puderzucker|||icing sugar\n            Rohrzucker|||cane sugar\n            Vanillezucker|||vanilla sugar\n            Backpulver|||baking powder\n            Trockenhefe|||dry yeast\n            Honig|||honey\n            Ahornsirup|||maple syrup\n            Agavendicksaft|||agave syrup\n            Konfit\xFCre|Konfit\xFCre||jam\n            Nuss-Nougat-Creme|Nuss-Nougat-Creme||hazelnut spread\n            Schokolade|Schoggi||chocolate\n            Kakaopulver|||cocoa powder\n            M\xFCsli|M\xFCesli||muesli\n            Cornflakes|||cornflakes\n            Granola|||granola\n            Erdnussbutter|||peanut butter\n            Brauner Zucker|||brown sugar\n            Gelierzucker|||jam-setting sugar|sugar\n            Kokosbl\xFCtenzucker|||coconut blossom sugar|sugar\n            Xylit|Birkenzucker||xylitol|sugar\n            Zuckerr\xFCbensirup|Birnel||fruit syrup|honey\n            Dattelsirup|||date syrup|honey\n            Frische Hefe|||fresh yeast\n            Natron|||baking soda\n            Vanilleschote|Vanillest\xE4ngel||vanilla pod\n            Vanilleextrakt|||vanilla extract\n            Agar-Agar|||agar-agar\n            Puddingpulver|Cremepulver||custard powder (baking)|baking\n            Zartbitterschokolade|Dunkle Schokolade||dark chocolate\n            Milchschokolade|Milchschoggi||milk chocolate|chocolate\n            Wei\xDFe Schokolade|Weisse Schoggi||white chocolate|chocolate\n            Schokotropfen|Schoggiw\xFCrfeli||chocolate chips\n            Kuvert\xFCre|Couverture||couverture|chocolate\n            Marzipan|||marzipan|nuts\n            Kokosraspel|||desiccated coconut|coconutmilk\n            Erdbeerkonfit\xFCre|||strawberry jam|jam\n            Aprikosenkonfit\xFCre||Marillenmarmelade|apricot jam|jam\n            Butterkekse|Petit Beurre||petit beurre biscuits|baking\n            L\xF6ffelbiskuits||Biskotten|ladyfingers|baking\n            Amarettini|||amarettini|baking\n            Haferkekse|||oat biscuits|baking\n            Lebkuchen|||gingerbread biscuits|baking\n            Marshmallows|||marshmallows|-\n            Fruchtgummi|||fruit gums|-\n            Schokoriegel|||chocolate bar|-\n            M\xFCsliriegel|Getreideriegel||cereal bar|-\n            Bircherm\xFCsli|Bircherm\xFCesli||bircher muesli\n            Puffreis|||puffed cereal|muesli\n            Kaffee|||coffee|-\n            Schwarztee|||black tea|-\n            Apfelsaft|||apple juice|-\n            Orangensaft|||orange juice\n            Traubensaft|||grape juice|-\n            Tomatensaft|||tomato juice|-\n            Wei\xDFwein|Weisswein||white wine|fruit\n            Rotwein|||red wine|fruit\n            Bier|||beer|-\n        '), shelf(this, 'N\xFCsse & Samen', 'Nuts & seeds', '\n            Waln\xFCsse|Baumn\xFCsse||walnuts\n            Haseln\xFCsse|||hazelnuts\n            Mandeln|||almonds\n            Cashewn\xFCsse|||cashews\n            Erdn\xFCsse|||peanuts\n            Pistazien|||pistachios\n            Pinienkerne|||pine nuts\n            Sonnenblumenkerne|||sunflower seeds\n            K\xFCrbiskerne|||pumpkin seeds\n            Leinsamen|||linseed\n            Chiasamen|||chia seeds\n            Sesam|||sesame\n            Tahini|||tahini\n            Paran\xFCsse|||brazil nuts\n            Pekann\xFCsse|||pecans\n            Macadamian\xFCsse|||macadamia nuts\n            Nussmischung|||mixed nuts\n            Studentenfutter|||trail mix nuts|nuts\n            Gemahlene Mandeln|||ground almonds\n            Mandelbl\xE4ttchen|Mandelbl\xE4ttli||flaked almonds\n            Mandelmus|||almond butter|nuts\n            Cashewmus|||cashew butter|nuts\n            Hanfsamen|||hemp seeds|nuts\n            Schwarzer Sesam|||black sesame\n            Mohn|||poppy seeds|nuts\n            R\xF6stzwiebeln|||crispy fried onions|onion\n        '), shelf(this, 'Teige & K\xFChlregal', 'Pastry & chilled', '\n            M\xFCrbeteig|Kuchenteig|M\xFCrbteig|shortcrust pastry\n            Bl\xE4tterteig|||puff pastry\n            Pizzateig|||pizza dough\n            Flammkuchenteig|||tarte flamb\xE9e dough\n            Strudelteig|||strudel pastry|shortcrust\n            Guacamole|||guacamole\n            Tzatziki|||tzatziki\n            Quicheteig|||quiche pastry (shortcrust)|shortcrust\n            Filoteig|||filo pastry|puffpastry\n            Pasteten|Pastetli||vol-au-vent pastry shells|puffpastry\n            Lebkuchenteig|||gingerbread dough (baking)|-\n            Pl\xE4tzchenteig|Guetzliteig|Keksteig|cookie dough (baking)|-\n            Fertig-R\xF6sti-Teig|||grated potato mix|potato\n            Frischer Kartoffelteig|||fresh potato dough|potato\n            Baba Ganoush|||baba ganoush (eggplant)|eggplant\n            Antipasti|||antipasti vegetables|vegmix\n            Kartoffelsalat|||potato salad|potato\n            Coleslaw|||coleslaw cabbage salad|cabbage\n            Algensalat|||seaweed salad|vegmix\n            Nori-Bl\xE4tter|||nori sheets|vegmix\n            Wakame|||wakame|vegmix\n        '), shelf(this, 'Tiefk\xFChl & Fertiggerichte', 'Frozen & ready meals', '\n            Tiefk\xFChlerbsen|Erbsli (tiefgek\xFChlt)||frozen peas\n            Rahmspinat|||creamed spinach|spinach\n            Gem\xFCsemischung|||mixed vegetables\n            Wokgem\xFCse|||wok vegetables\n            Beerenmischung|||mixed berries\n            Pommes frites|||fries\n            R\xF6sti|R\xF6sti||hash browns (r\xF6sti)\n            Kroketten|||croquettes\n            Tiefk\xFChlpizza|||frozen pizza\n            Fr\xFChlingsrollen|||spring rolls\n            Gem\xFCse-Lasagne|||vegetable lasagna\n            Quiche|||quiche\n            Fertigsuppe|||instant soup\n            Tiefk\xFChlspinat|Blattspinat (tiefgek\xFChlt)||frozen spinach\n            Tiefk\xFChlbohnen|Bohnen (tiefgek\xFChlt)||frozen green beans\n            Tiefk\xFChlbrokkoli|Broccoli (tiefgek\xFChlt)||frozen broccoli\n            Tiefk\xFChl-Blumenkohl|Blumenkohl (tiefgek\xFChlt)|Tiefk\xFChl-Karfiol|frozen cauliflower\n            Tiefk\xFChl-Edamame|||frozen edamame\n            Tiefk\xFChlkr\xE4uter|||frozen herbs\n            Tiefk\xFChlhimbeeren|||frozen raspberries\n            Tiefk\xFChlmango|||frozen mango\n            Kartoffelp\xFCree-Pulver|Kartoffelstock (Pulver)||mashed potato flakes|potato\n            Wedges|Country Cuts||potato wedges|potato\n            Vanilleeis|Vanilleglace||vanilla ice cream|cream\n            Ratatouille|||ratatouille\n            Gyoza|||frozen gyoza|readymeal\n            Samosas|||frozen samosas|readymeal\n            K\xE4sek\xFCchlein|Ch\xE4sch\xFCechli||cheese tartlets|-\n            Tomatensuppe|||tomato soup|readymeal\n            K\xFCrbissuppe|||pumpkin soup|readymeal\n        ')]);
  var tmp_1 = this;
  tmp_1.lj_1 = lazy(Pantry$BY_NAME$delegate$lambda);
}
protoOf(Pantry).go = function (name) {
  var tmp = _get_shelfByName__7tglad(this);
  // Inline function 'kotlin.text.trim' call
  var this_0 = Lang_getInstance().of(name);
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$2 = toString_1(trim_0(isCharSequence(this_0) ? this_0 : THROW_CCE())).toLowerCase();
  var tmp0_elvis_lhs = tmp.t1(tmp$ret$2);
  var tmp_0;
  if (tmp0_elvis_lhs == null) {
    var tmp1_safe_receiver = FoodLexicon_getInstance().gl(Lang_getInstance().of(name));
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ri_1;
    var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.hg_1;
    var tmp_1;
    if (tmp3_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = _get_shelfByKey__vtso4z(Pantry_getInstance()).t1(tmp3_safe_receiver);
    }
    tmp_0 = tmp_1;
  } else {
    tmp_0 = tmp0_elvis_lhs;
  }
  return tmp_0;
};
protoOf(Pantry).op = function (name) {
  var tmp = _get_BY_NAME__mkh0ce(this);
  // Inline function 'kotlin.text.trim' call
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$2 = toString_1(trim_0(isCharSequence(name) ? name : THROW_CCE())).toLowerCase();
  // Inline function 'kotlin.takeIf' call
  var this_0 = tmp.t1(tmp$ret$2);
  var tmp_0;
  if (!Lang_getInstance().re_1.ks_1) {
    tmp_0 = this_0;
  } else {
    tmp_0 = null;
  }
  var tmp0_elvis_lhs = tmp_0;
  var tmp_1;
  if (tmp0_elvis_lhs == null) {
    var tmp_2 = _get_BY_NAME__mkh0ce(this);
    // Inline function 'kotlin.text.trim' call
    var this_1 = Lang_getInstance().of(name);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$7 = toString_1(trim_0(isCharSequence(this_1) ? this_1 : THROW_CCE())).toLowerCase();
    tmp_1 = tmp_2.t1(tmp$ret$7);
  } else {
    tmp_1 = tmp0_elvis_lhs;
  }
  return tmp_1;
};
protoOf(Pantry).mj = function () {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = this.kj_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var list = element.ki_1;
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
function guess_0($this, anyLanguage) {
  var name = Lang_getInstance().of(anyLanguage);
  var tmp0_subject = Companion_getInstance_15().hi(name);
  switch (tmp0_subject == null ? -1 : tmp0_subject.y1_1) {
    case 1:
      return Place_FREEZER_getInstance();
    case 2:
      var tmp;
      var tmp1_safe_receiver = Pantry_getInstance().go(name);
      if ((tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ii_1) === 'Saucen, \xD6l & Essig') {
        tmp = Place_SPICES_getInstance();
      } else {
        tmp = Place_CUPBOARD_getInstance();
      }

      return tmp;
    default:
      break;
  }
  var tmp2_safe_receiver = Pantry_getInstance().op(name);
  var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.bi_1;
  var tmp_0;
  if (tmp3_elvis_lhs == null) {
    var tmp4_safe_receiver = FoodLexicon_getInstance().gl(name);
    var tmp5_safe_receiver = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.ri_1;
    tmp_0 = tmp5_safe_receiver == null ? null : tmp5_safe_receiver.ig_1;
  } else {
    tmp_0 = tmp3_elvis_lhs;
  }
  var tmp6_elvis_lhs = tmp_0;
  var food = tmp6_elvis_lhs == null ? name : tmp6_elvis_lhs;
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = food.toLowerCase();
  var tmp7_safe_receiver = $this.eq_1.t1(tmp$ret$1);
  if (tmp7_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp7_safe_receiver;
  }
  var tmp8_safe_receiver = Pantry_getInstance().go(name);
  var shelf = tmp8_safe_receiver == null ? null : tmp8_safe_receiver.ii_1;
  var tmp_1;
  if (shelf === 'Kr\xE4uter & Gew\xFCrze') {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$4 = name.toLowerCase();
    tmp_1 = $this.cq_1.u7(tmp$ret$4);
  } else {
    tmp_1 = false;
  }
  if (tmp_1)
    return Place_FRIDGE_getInstance();
  if (equals(Companion_getInstance_15().hi(food), FoodKind_FROZEN_getInstance()))
    return Place_FREEZER_getInstance();
  // Inline function 'kotlin.collections.get' call
  var this_0 = $this.dq_1;
  var tmp9_elvis_lhs = (isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).t1(shelf);
  return tmp9_elvis_lhs == null ? Place_CUPBOARD_getInstance() : tmp9_elvis_lhs;
}
function howLong($this, anyLanguage) {
  var name = Lang_getInstance().of(anyLanguage);
  var tmp0_safe_receiver = Pantry_getInstance().op(name);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bi_1;
  var tmp;
  if (tmp1_elvis_lhs == null) {
    var tmp2_safe_receiver = FoodLexicon_getInstance().gl(name);
    var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.ri_1;
    tmp = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.ig_1;
  } else {
    tmp = tmp1_elvis_lhs;
  }
  var tmp4_elvis_lhs = tmp;
  var food = tmp4_elvis_lhs == null ? name : tmp4_elvis_lhs;
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = food.toLowerCase();
  var tmp5_safe_receiver = $this.gq_1.t1(tmp$ret$1);
  if (tmp5_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp5_safe_receiver;
  }
  var tmp_0;
  switch ($this.hi(name).y1_1) {
    case 3:
      tmp_0 = 2;
      break;
    case 1:
      tmp_0 = 1;
      break;
    case 0:
    case 4:
      tmp_0 = 0;
      break;
    case 2:
      var tmp7_safe_receiver = Pantry_getInstance().go(name);
      switch (tmp7_safe_receiver == null ? null : tmp7_safe_receiver.ii_1) {
        case 'Backen, S\xFC\xDFes & Fr\xFChst\xFCck':
        case 'N\xFCsse & Samen':
        case 'Kr\xE4uter & Gew\xFCrze':
          tmp_0 = 2;
          break;
        case 'H\xFClsenfr\xFCchte & Konserven':
        case 'Fisch ger\xE4uchert & Konserven':
          tmp_0 = 0;
          break;
        default:
          tmp_0 = 1;
          break;
      }

      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp_0;
}
function EXCEPTIONS$_anonymous_$put_qyrp4o($this_apply, place, names) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = split(names, charArrayOf([_Char___init__impl__6a9atx(59)])).i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = toString_1(trim_0(isCharSequence(element) ? element : THROW_CCE())).toLowerCase();
    $this_apply.v3(tmp$ret$2, place);
  }
  return Unit_instance;
}
function LASTS$_anonymous_$put_pm3yxb($this_apply, rank, names) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = split(names, charArrayOf([_Char___init__impl__6a9atx(59)])).i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = toString_1(trim_0(isCharSequence(element) ? element : THROW_CCE())).toLowerCase();
    $this_apply.v3(tmp$ret$2, rank);
  }
  return Unit_instance;
}
var Place_FRIDGE_instance;
var Place_FREEZER_instance;
var Place_CUPBOARD_instance;
var Place_SPICES_instance;
var Place_COUNTER_instance;
function Companion_17() {
  Companion_instance_17 = this;
  this.zp_1 = HashMap_init_$Create$();
  this.aq_1 = 'Kr\xE4uter & Gew\xFCrze';
  this.bq_1 = 'Saucen, \xD6l & Essig';
  this.cq_1 = Regex_init_$Create$_0('\\bfrisch|\\bfresh\\b|\\bbund\\b|\\bbunch\\b');
  this.dq_1 = mapOf([to('Gem\xFCse', Place_FRIDGE_getInstance()), to('Obst', Place_COUNTER_getInstance()), to('Kr\xE4uter & Gew\xFCrze', Place_SPICES_getInstance()), to('Milch, K\xE4se & Eier', Place_FRIDGE_getInstance()), to('Fleisch frisch', Place_FRIDGE_getInstance()), to('Gefl\xFCgel', Place_FRIDGE_getInstance()), to('Wurst & Aufschnitt', Place_FRIDGE_getInstance()), to('Ger\xE4uchert & getrocknet', Place_FRIDGE_getInstance()), to('Fisch & Meeresfr\xFCchte frisch', Place_FRIDGE_getInstance()), to('Fisch ger\xE4uchert & Konserven', Place_FRIDGE_getInstance()), to('Fleisch & Fisch tiefgek\xFChlt und fertig', Place_FRIDGE_getInstance()), to('Pflanzliche Alternativen', Place_FRIDGE_getInstance()), to('Nudeln, Reis & Getreide', Place_CUPBOARD_getInstance()), to('Brot & Backwaren', Place_COUNTER_getInstance()), to('H\xFClsenfr\xFCchte & Konserven', Place_CUPBOARD_getInstance()), to('Saucen, \xD6l & Essig', Place_SPICES_getInstance()), to('Backen, S\xFC\xDFes & Fr\xFChst\xFCck', Place_CUPBOARD_getInstance()), to('N\xFCsse & Samen', Place_CUPBOARD_getInstance()), to('Teige & K\xFChlregal', Place_FRIDGE_getInstance()), to('Tiefk\xFChl & Fertiggerichte', Place_FREEZER_getInstance())]);
  var tmp = this;
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  EXCEPTIONS$_anonymous_$put_qyrp4o(this_0, Place_CUPBOARD_getInstance(), 'Zwiebeln;Rote Zwiebeln;Wei\xDFe Zwiebeln;Schalotten;Knoblauch;Kartoffeln;Violette Kartoffeln;Babykartoffeln;S\xFC\xDFkartoffeln;K\xFCrbis;Butternut-K\xFCrbis;Hokkaidok\xFCrbis;Yamswurzel;Maniok;Getrocknete Steinpilze;Kondensmilch;Milchpulver;Stockfisch;Hering in Tomatensauce;Sojaschnetzel;Ei-Ersatz;Haferdrink;Sojadrink;Mandeldrink;Reisdrink;Kokosdrink;Dinkeldrink;Cashewdrink;Erbsendrink;Kn\xE4ckebrot;Cracker;Grissini;Zwieback;Reiswaffeln;Maiswaffeln;Taco-Schalen;Tortilla-Chips;Cro\xFBtons;Pumpernickel;Gem\xFCsebr\xFChe;Bolognese-Sauce;Nori-Bl\xE4tter;Wakame;Kartoffelp\xFCree-Pulver;Fertigsuppe;Tomatensuppe;K\xFCrbissuppe;Fondue-Mischung');
  EXCEPTIONS$_anonymous_$put_qyrp4o(this_0, Place_FRIDGE_getInstance(), 'Erdbeeren;Himbeeren;Heidelbeeren;Brombeeren;Johannisbeeren;Stachelbeeren;Weintrauben;Trauben;Kirschen;Frische Pasta;Ravioli;Tortellini;Gnocchi;Schupfnudeln;Sp\xE4tzle;Kn\xF6pfle;Hummus;Kimchi;Pesto;Pesto rosso;Mayonnaise;Salatdressing;Tatarsauce;Aioli;Sauce Hollandaise;Frische Hefe;Rote Bete vakuumiert;Ratatouille;Quiche;K\xE4sek\xFCchlein;Butterschmalz');
  EXCEPTIONS$_anonymous_$put_qyrp4o(this_0, Place_FREEZER_getInstance(), 'Fischst\xE4bchen;Backfisch;Schlemmerfilet;Meeresfr\xFCchtemischung;Tintenfischringe;H\xE4hnchennuggets;Vegane Fischst\xE4bchen;Veggie-Nuggets;Edamame;Vanilleeis');
  EXCEPTIONS$_anonymous_$put_qyrp4o(this_0, Place_COUNTER_getInstance(), 'Avocado;Kochbananen');
  tmp.eq_1 = this_0;
  this.fq_1 = HashMap_init_$Create$();
  var tmp_0 = this;
  // Inline function 'kotlin.apply' call
  var this_1 = HashMap_init_$Create$();
  LASTS$_anonymous_$put_pm3yxb(this_1, 2, 'Mehl;Dinkelmehl;Vollkornmehl;Roggenmehl;Ruchmehl;Zopfmehl;Kn\xF6pflimehl;Halbwei\xDFmehl;Buchweizenmehl;Kichererbsenmehl;Mandelmehl;Reismehl;Maismehl;Speisest\xE4rke;Kartoffelst\xE4rke;Paniermehl;Panko;Butterschmalz;Tomatenmark;Kapern;Senf;Ketchup;Mayonnaise;Margarine;Sardellenpaste;Milchpulver');
  LASTS$_anonymous_$put_pm3yxb(this_1, 1, 'Butter;Knoblauch;Ingwer;Parmesan;Reibk\xE4se;Pesto;Pesto rosso;Oliven;Essiggurken;Rote Linsen;Braune Linsen;Beluga-Linsen;Gr\xFCne Linsen;Berglinsen;Gelbe Linsen;Getrocknete Kichererbsen;Getrocknete Erbsen;Mungbohnen;Getrocknete Tomaten');
  LASTS$_anonymous_$put_pm3yxb(this_1, 0, 'Haferdrink;Sojadrink;Mandeldrink;Milch;Schokolade;Bier;Apfelsaft;Orangensaft;Wei\xDFwein;Rotwein');
  tmp_0.gq_1 = this_1;
}
protoOf(Companion_17).hq = function (item) {
  var tmp0 = get_entries_1();
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (element.x1_1 === item.co_1) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$1;
  return tmp0_elvis_lhs == null ? this.hi(item.zn_1) : tmp0_elvis_lhs;
};
protoOf(Companion_17).hi = function (name) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = this.zp_1;
  var value = this_0.t1(name);
  var tmp;
  if (value == null) {
    var answer = guess_0(Companion_getInstance_17(), name);
    this_0.v3(name, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  return tmp;
};
protoOf(Companion_17).wu = function (name) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = this.fq_1;
  var value = this_0.t1(name);
  var tmp;
  if (value == null) {
    var answer = howLong(Companion_getInstance_17(), name);
    this_0.v3(name, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  return tmp;
};
var Companion_instance_17;
function Companion_getInstance_17() {
  Place_initEntries();
  if (Companion_instance_17 == null)
    new Companion_17();
  return Companion_instance_17;
}
function values_1() {
  return [Place_FRIDGE_getInstance(), Place_FREEZER_getInstance(), Place_CUPBOARD_getInstance(), Place_SPICES_getInstance(), Place_COUNTER_getInstance()];
}
function get_entries_1() {
  if ($ENTRIES_1 == null)
    $ENTRIES_1 = enumEntries(values_1());
  return $ENTRIES_1;
}
var Place_entriesInitialized;
function Place_initEntries() {
  if (Place_entriesInitialized)
    return Unit_instance;
  Place_entriesInitialized = true;
  Place_FRIDGE_instance = new Place('FRIDGE', 0, 'K\xFChlschrank', 'Fridge');
  Place_FREEZER_instance = new Place('FREEZER', 1, 'Tiefk\xFChler', 'Freezer');
  Place_CUPBOARD_instance = new Place('CUPBOARD', 2, 'Vorratsschrank', 'Cupboard');
  Place_SPICES_instance = new Place('SPICES', 3, 'Gew\xFCrze, \xD6l & Saucen', 'Spices, oil & sauces');
  Place_COUNTER_instance = new Place('COUNTER', 4, 'Obst & Brot', 'Fruit & bread');
  Companion_getInstance_17();
}
var $ENTRIES_1;
function Place(name, ordinal, de, en) {
  Enum.call(this, name, ordinal);
  this.zu_1 = de;
  this.av_1 = en;
}
function Place_FRIDGE_getInstance() {
  Place_initEntries();
  return Place_FRIDGE_instance;
}
function Place_FREEZER_getInstance() {
  Place_initEntries();
  return Place_FREEZER_instance;
}
function Place_CUPBOARD_getInstance() {
  Place_initEntries();
  return Place_CUPBOARD_instance;
}
function Place_SPICES_getInstance() {
  Place_initEntries();
  return Place_SPICES_instance;
}
function Place_COUNTER_getInstance() {
  Place_initEntries();
  return Place_COUNTER_instance;
}
function RecipeBook$Entry$lines$delegate$lambda(this$0) {
  return function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = IngredientList_getInstance().sr(this$0.iv_1.x9_1, this$0.gv_1, this$0.hv_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var tmp$ret$0 = item.rq(this$0.bv_1);
      destination.g(tmp$ret$0);
    }
    return destination;
  };
}
function RecipeBook$Entry$_get_lines_$ref_rmx92a() {
  return function (p0) {
    return p0.mv();
  };
}
function RecipeBook$Entry$appliances$delegate$lambda(this$0) {
  return function () {
    return Companion_instance_11.oc(this$0.iv_1.x9_1);
  };
}
function RecipeBook$Entry$_get_appliances_$ref_rzgcxf() {
  return function (p0) {
    return p0.nv();
  };
}
function Item_1(key, de, en, words) {
  this.ov_1 = key;
  this.pv_1 = de;
  this.qv_1 = en;
  this.rv_1 = words;
}
function Entry_2(diet, cuisine, minutes, name, desc, need, optional, steps) {
  this.bv_1 = diet;
  this.cv_1 = cuisine;
  this.dv_1 = minutes;
  this.ev_1 = name;
  this.fv_1 = desc;
  this.gv_1 = need;
  this.hv_1 = optional;
  this.iv_1 = steps;
  var tmp = this;
  tmp.jv_1 = lazy(RecipeBook$Entry$lines$delegate$lambda(this));
  this.kv_1 = null;
  var tmp_0 = this;
  tmp_0.lv_1 = lazy(RecipeBook$Entry$appliances$delegate$lambda(this));
}
protoOf(Entry_2).mv = function () {
  var tmp0 = this.jv_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('lines', 1, tmp, RecipeBook$Entry$_get_lines_$ref_rmx92a(), null);
  return tmp0.q1();
};
protoOf(Entry_2).nv = function () {
  var tmp0 = this.lv_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('appliances', 1, tmp, RecipeBook$Entry$_get_appliances_$ref_rzgcxf(), null);
  return tmp0.q1();
};
function RecipeBook$DATA$delegate$lambda() {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = RecipeBook_getInstance().oj_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var list = lines(resource(element));
    addAll(destination, list);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    var tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(element_0)) {
      tmp = !startsWith(element_0, '#');
    } else {
      tmp = false;
    }
    if (tmp) {
      destination_0.g(element_0);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
  var _iterator__ex2g4s_1 = destination_0.i();
  while (_iterator__ex2g4s_1.j()) {
    var item = _iterator__ex2g4s_1.k();
    var f = split(item, charArrayOf([_Char___init__impl__6a9atx(59)]));
    var steps = split(f.m(7), charArrayOf([_Char___init__impl__6a9atx(124)]));
    var tmp_0;
    switch (f.m(0)) {
      case 'V':
        tmp_0 = Diet_VEGAN_getInstance();
        break;
      case 'G':
        tmp_0 = Diet_VEGETARIAN_getInstance();
        break;
      case 'F':
        tmp_0 = Diet_FISH_getInstance();
        break;
      default:
        tmp_0 = Diet_MEAT_getInstance();
        break;
    }
    var tmp_1 = valueOf_0(f.m(1));
    var tmp_2 = toInt(f.m(2));
    var tmp_3 = invoke$_anonymous_$pair_plmk9p(f.m(3));
    var tmp_4 = invoke$_anonymous_$pair_plmk9p(f.m(4));
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(f.m(5), charArrayOf([_Char___init__impl__6a9atx(44)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_2 = this_0.i();
    while (_iterator__ex2g4s_2.j()) {
      var item_0 = _iterator__ex2g4s_2.k();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$8 = toString_1(trim_0(isCharSequence(item_0) ? item_0 : THROW_CCE()));
      destination_2.g(tmp$ret$8);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_3 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = destination_2.i();
    while (_iterator__ex2g4s_3.j()) {
      var element_1 = _iterator__ex2g4s_3.k();
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(element_1) > 0) {
        destination_3.g(element_1);
      }
    }
    var tmp_5 = destination_3;
    // Inline function 'kotlin.collections.map' call
    var this_1 = split(f.m(6), charArrayOf([_Char___init__impl__6a9atx(44)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_4 = this_1.i();
    while (_iterator__ex2g4s_4.j()) {
      var item_1 = _iterator__ex2g4s_4.k();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$16 = toString_1(trim_0(isCharSequence(item_1) ? item_1 : THROW_CCE()));
      destination_4.g(tmp$ret$16);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_5 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = destination_4.i();
    while (_iterator__ex2g4s_5.j()) {
      var element_2 = _iterator__ex2g4s_5.k();
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(element_2) > 0) {
        destination_5.g(element_2);
      }
    }
    var tmp_6 = destination_5;
    // Inline function 'kotlin.collections.map' call
    var this_2 = split(steps.m(0), charArrayOf([_Char___init__impl__6a9atx(47)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_6 = this_2.i();
    while (_iterator__ex2g4s_6.j()) {
      var item_2 = _iterator__ex2g4s_6.k();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$24 = toString_1(trim_0(isCharSequence(item_2) ? item_2 : THROW_CCE()));
      destination_6.g(tmp$ret$24);
    }
    var tmp_7 = destination_6;
    // Inline function 'kotlin.collections.getOrElse' call
    var tmp_8;
    if (0 <= 1 ? 1 < steps.l() : false) {
      tmp_8 = steps.m(1);
    } else {
      tmp_8 = steps.m(0);
    }
    var tmp$ret$28 = tmp_8;
    // Inline function 'kotlin.collections.map' call
    var this_3 = split(tmp$ret$28, charArrayOf([_Char___init__impl__6a9atx(47)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_7 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var _iterator__ex2g4s_7 = this_3.i();
    while (_iterator__ex2g4s_7.j()) {
      var item_3 = _iterator__ex2g4s_7.k();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$30 = toString_1(trim_0(isCharSequence(item_3) ? item_3 : THROW_CCE()));
      destination_7.g(tmp$ret$30);
    }
    var tmp$ret$33 = new Entry_2(tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, to(tmp_7, destination_7));
    destination_1.g(tmp$ret$33);
  }
  return destination_1;
}
function invoke$_anonymous_$pair_plmk9p(s) {
  // Inline function 'kotlin.let' call
  var p = split(s, charArrayOf([_Char___init__impl__6a9atx(124)]));
  var tmp = p.m(0);
  // Inline function 'kotlin.collections.getOrElse' call
  var tmp_0;
  if (0 <= 1 ? 1 < p.l() : false) {
    tmp_0 = p.m(1);
  } else {
    tmp_0 = p.m(0);
  }
  var tmp$ret$1 = tmp_0;
  return to(tmp, tmp$ret$1);
}
function RecipeBook$_get_DATA_$ref_td5t7n() {
  return function (p0) {
    return p0.sv();
  };
}
function RecipeBook() {
  RecipeBook_instance = this;
  var tmp = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = lines('tomato|Tomaten|tomatoes|tomate,tomato,cherrytomat,paradeis,paradeiser,getrocknete tomaten,dried tomato,sundried\nonion|Zwiebel|onion|zwiebel,onion,schalotte,shallot\ngarlic|Knoblauch|garlic|knoblauch,garlic\npotato|Kartoffeln|potatoes|kartoffel,potato,erd\xE4pfel,r\xF6sti,roesti,pommes,frites,fries,kroketten,croquette,kartoffelstock,mashed potato,hash brown\ncarrot|Karotten|carrots|karotte,m\xF6hre,moehre,r\xFCebli,carrot\npepper|Paprika|bell pepper|paprika,pepper,peperoni,ajvar,bell pepper\nzucchini|Zucchini|zucchini|zucchini,courgette,zucchetti\neggplant|Aubergine|eggplant|aubergine,eggplant,melanzani\nmushroom|Champignons|mushrooms|champignon,pilz,mushroom,steinpilz,shiitake,austernpilz,eierschwamm,pfifferling,porcini,chanterelle,eierschw\xE4mm\nspinach|Spinat|spinach|spinat,spinach,mangold,chard,rahmspinat,creamed spinach,blattspinat\nbroccoli|Brokkoli|broccoli|brokkoli,broccoli\ncauliflower|Blumenkohl|cauliflower|blumenkohl,cauliflower,karfiol\ncabbage|Kohl|cabbage|kohl,cabbage,wei\xDFkohl,rotkohl,rotkraut,wei\xDFkraut,weisskraut,sauerkraut,wirz,wirsing,rosenkohl,federkohl,gr\xFCnkohl,pak choi,pak-choi,chinakohl,kale,brussels sprout,savoy,spitzkohl,kabis\nleek|Lauch|leek|lauch,porree,leek\ncucumber|Gurke|cucumber|gurke,cucumber\nlettuce|Salat|lettuce|blattsalat,kopfsalat,lettuce,rucola,rocket,eisberg,n\xFCsslisalat,feldsalat,vogerlsalat,lattich,eisbergsalat,chicor\xE9e,chicoree,endivie,radicchio,lollo,salad,romana,chicory\navocado|Avocado|avocado|avocado,guacamole\ncorn|Mais|corn|mais,corn\npeas|Erbsen|peas|erbse,peas,kefen,zuckerschote,erbsli,snow pea,sugar snap,mange\nbeans|Bohnen|beans|bohne,beans,kidney,fisolen,edamame,borlotti,cannellini,weisse bohnen,wei\xDFe bohnen,schwarze bohnen,black beans,white beans,green beans\nchickpeas|Kichererbsen|chickpeas|kichererbse,chickpea,hummus,houmous\nlentils|Linsen|lentils|linse,lentil,beluga\npumpkin|K\xFCrbis|pumpkin|k\xFCrbis,kuerbis,pumpkin,squash\nsweetpotato|S\xFC\xDFkartoffel|sweet potato|s\xFC\xDFkartoffel,s\xFCsskartoffel,sweet potato\napple|\xC4pfel|apples|apfel,\xE4pfel,apple\nbanana|Bananen|bananas|banane,banana\nlemon|Zitrone|lemon|zitrone,lemon,limette,lime,zitronensaft,lemon juice,limettensaft\nberries|Beeren|berries|beere,berry,erdbeer,himbeer,heidelbeer,strawberr,raspberr,blueberr,himbeeren,brombeer,johannisbeer,cranberr,blackberr,beerenmischung,mixed berries,raspberry\negg|Eier|eggs|ei,eier,egg,eggs\nmilk|Milch|milk|milch,milk,buttermilch,vollmilch,milchdrink,buttermilk,whole milk\ncream|Sahne|cream|sahne,rahm,cream,schmand,cr\xE8me,obers,cr\xE8me fra\xEEche,creme fraiche,sauerrahm,saurer halbrahm,haferrahm,hafer cuisine,soja cuisine,soya cuisine,kochcreme,sour cream,cooking cream,oat cream,halbrahm,vollrahm,saucenhalbrahm\nbutter|Butter|butter|butter,margarine,vegane butter,plant butter\ncheese|K\xE4se|cheese|k\xE4se,kaese,cheese,gouda,emmentaler,cheddar,bergk\xE4se,gruy\xE8re,gruyere,appenzeller,raclette,tilsiter,vacherin,t\xEAte de moine,frischk\xE4se,frischkaese,h\xFCttenk\xE4se,cottage,ziegenk\xE4se,goat cheese,cream cheese,reibk\xE4se,vegan cheese,veganer k\xE4se,vegane k\xE4se,k\xE4sealternative,fondue,schmelzk\xE4se,mozzarella vegan,emmental\nparmesan|Parmesan|parmesan|parmesan,grana,pecorino,sbrinz\nmozzarella|Mozzarella|mozzarella|mozzarella,burrata\nfeta|Feta|feta|feta,schafsk\xE4se,hirtenk\xE4se\nyogurt|Joghurt|yogurt|joghurt,jogurt,yogurt,yoghurt,kefir,tzatziki,sojajoghurt,kokosjoghurt,soy yogurt,coconut yogurt,greek yogurt,griechischer\ntofu|Tofu|tofu|tofu,tempeh,r\xE4uchertofu,seidentofu,silken,smoked tofu\nchicken|H\xE4hnchen|chicken|h\xE4hnchen,haehnchen,huhn,poulet,chicken,h\xFChnchen,h\xFChner,hendl,g\xFCggeli,poularde\nturkey|Truthahn|turkey|pute,truthahn,truten,turkey\nbeef|Rindfleisch|beef|rind,beef,steak,entrec\xF4te,roastbeef,siedfleisch,tafelspitz,suppenfleisch\nveal|Kalbfleisch|veal|kalb,veal\nlamb|Lammfleisch|lamb|lamm,lamb,gigot,schaffleisch,hammel,mutton\ngame|Wild|game|venison,hirschfleisch,rehfleisch,rehragout,rehr\xFCcken,rehschnitzel,hirschragout,hirschpfeffer,rehpfeffer,wildschwein,wild boar,kaninchen,rabbit\nduck|Ente oder Gans|duck or goose|entenbrust,entenkeule,entenfleisch,g\xE4nsebrust,g\xE4nsekeule,duck,goose\nmince|Hackfleisch|minced meat|hackfleisch,gehacktes,hack,mince,ground beef,faschiert,hackt\xE4tschli,frikadelle,meatball,burger patty\npork|Schweinefleisch|pork|schwein,pork,kotelett,schnitzel,kassler,kasseler,spareribs\nbacon|Speck|bacon|speck,bacon,pancetta,guanciale,lardon\nham|Schinken|ham|schinken,ham,prosciutto,b\xFCndnerfleisch,bresaola,trockenfleisch,mostbr\xF6ckli\nsausage|Wurst|sausages|wurst,w\xFCrst,sausage,chorizo,salami,cervelat,wienerli,frankfurter,salsiz,landj\xE4ger,mortadella,merguez,saucisson,lyoner,fleischk\xE4se,leberk\xE4s\nfish|Fisch|fish|fisch,fish,kabeljau,cod,forelle,trout,dorsch,zander,pangasius,seelachs,egli,felchen,barsch,sardine,makrele,mackerel,sardelle,anchov,hering,herring,matjes,scholle,seezunge,heilbutt,halibut,dorade,sea bream,sea bass,haddock,pollock\nsalmon|Lachs|salmon|lachs,salmon,graved\ntuna|Thunfisch|tuna|thunfisch,thon,tuna\nshrimp|Garnelen|shrimp|garnele,shrimp,prawn,crevette,krevette,scampi,langoustine,flusskrebs,crayfish\nmussels|Muscheln|mussels and clams|muschel,mussel,clam,vongole,auster,oyster,scallop\nsquid|Tintenfisch|squid|tintenfisch,calamari,kalmar,oktopus,octopus,pulpo,squid,sepia\npasta|Nudeln|pasta|nudel,pasta,spaghetti,penne,fusilli,tagliatelle,maccheroni,h\xF6rnli,teigwaren,makkaroni,farfalle,lasagne,ravioli,tortellini,cannelloni,rigatoni,orecchiette,vollkornspaghetti,lasagnebl\xE4tter,lasagna,macaroni\nrice|Reis|rice|reis,rice,risotto,jasminreis,vollkornreis,parboiled,milchreis,sushireis,wildreis\nnoodles|Asia-Nudeln|noodles|mie,udon,soba,ramen,glasnudel,reisnudel,noodle,mie-nudel,mienudel,rice noodle,glass noodle,udon noodle,udon-nudel\nbread|Brot|bread|brot,bread,toast,baguette,br\xF6tchen,zopf,semmel,weggli,gipfeli,pita,naan,fladenbrot,kn\xE4ckebrot,knaeckebrot,cracker,zwieback,grissini,bagel,tortilla chips,paniermehl,breadcrumb,flatbread,crispbread,toastbrot,striezel,croissant,kipferl\ntortilla|Tortillas|tortillas|tortilla,wrap\nflour|Mehl|flour|mehl,flour,maizena,maisst\xE4rke,st\xE4rke,dinkelmehl,vollkornmehl,cornstarch,starch,spelt flour,wholemeal flour\noats|Haferflocken|oats|hafer,oat,oats,oat flakes,rolled oats,haferflocken\ncouscous|Couscous|couscous|couscous\ncoconutmilk|Kokosmilch|coconut milk|kokosmilch,coconut milk,kokos,kokoscreme,kokosrahm,coconut cream\ntomatocan|Dosentomaten|canned tomatoes|dosentomate,passata,tomatenmark,tomatenp\xFCree,st\xFCckige tomaten,gehackte tomaten,pelati,tomato paste,canned tomato,polpa\nstock|Br\xFChe|stock|br\xFChe,bruehe,fond,bouillon,stock,broth,gem\xFCsesuppe,suppenw\xFCrfel,gem\xFCsebouillon,vegetable stock,stock cube\ncurry|Currypaste/-pulver|curry paste/powder|curry,curry powder,currypulver\nsoy|Sojasauce|soy sauce|soja,soy,teriyaki,tamari,soy sauce\nginger|Ingwer|ginger|ingwer,ginger\nherbs|Kr\xE4uter|herbs|basilikum,petersilie,koriander,schnittlauch,dill,basil,parsley,cilantro,coriander,chive,kr\xE4uter,herb,minze,mint,thymian,rosmarin,thyme,rosemary,oregano,lorbeer,bay leaf,majoran,marjoram,salbei,sage,estragon,tarragon,kerbel,herbes,kr\xE4utermischung,bay lea\nnuts|N\xFCsse|nuts|nuss,n\xFCsse,nut,nuts,mandel,almond,cashew,erdnuss,peanut,walnuss,walnut,haselnuss,hazelnut,pinienkern,pine nut,pistazie,pistachio,sonnenblumenkern,sunflower seed,k\xFCrbiskern,pumpkin seed,leinsamen,linseed,flaxseed,chiasamen,chia,sesam,sesame,tahin,tahini,erdnussbutter,peanut butter,mandelmus,nut butter,macadamia,pecan\nhoney|Honig|honey|honig,honey,ahornsirup,maple,agave,agavendicksaft,birnel,dattelsirup,syrup,sirup\nsugar|Zucker|sugar|zucker,sugar,puderzucker,rohrzucker,icing sugar,cane sugar,brown sugar,rohzucker\nchocolate|Schokolade|chocolate|schoko,chocolate,kakao,cocoa,nougat,schoggi,kakaopulver,cocoa powder,hazelnut spread,nuss-nougat,ovomaltine,choc\nquark|Quark|quark|quark,topfen,magerquark,rahmquark,skyr\npolenta|Polenta|polenta|polenta,maisgriess,maisgrie\xDF,bramata\nquinoa|Quinoa|quinoa|quinoa\nbulgur|Bulgur|bulgur|bulgur\nfennel|Fenchel|fennel|fenchel,fennel\ncelery|Sellerie|celery|sellerie,stangensellerie,knollensellerie,celery,celeriac\nbeetroot|Randen|beetroot|randen,rande,rote bete,rote beete,rote r\xFCbe,beetroot,beet\nkohlrabi|Kohlrabi|kohlrabi|kohlrabi\nradish|Radieschen|radishes|radieschen,radiesli,rettich,radish\nasparagus|Spargel|asparagus|spargel,asparagus\nspringonion|Fr\xFChlingszwiebeln|spring onions|fr\xFChlingszwiebel,lauchzwiebel,spring onion,scallion\nchili|Chili|chili|chili,chilischote,peperoncini,jalape\xF1o,jalapeno\nolives|Oliven|olives|olive,oliven\npesto|Pesto|pesto|pesto\nmustard|Senf|mustard|senf,mustard,moutarde,dijon\npuffpastry|Bl\xE4tterteig|puff pastry|bl\xE4tterteig,puff pastry\nshortcrust|Kuchenteig|shortcrust pastry|kuchenteig,m\xFCrbeteig,m\xFCrbteig,w\xE4henteig,shortcrust,pie crust,strudelteig,strudel pastry\npizzadough|Pizzateig|pizza dough|pizzateig,pizza dough,flammkuchenteig,flammkuchen,tarte flamb\xE9e\ngnocchi|Gnocchi|gnocchi|gnocchi\nspaetzle|Sp\xE4tzli|sp\xE4tzle|sp\xE4tzli,sp\xE4tzle,kn\xF6pfli,nockerl,spaetzle,kn\xF6pfle\nricotta|Ricotta|ricotta|ricotta\nmascarpone|Mascarpone|mascarpone|mascarpone\nhalloumi|Halloumi|halloumi|halloumi,grillk\xE4se,bratk\xE4se,paneer\nplantmilk|Haferdrink|plant milk|hafermilch,haferdrink,sojamilch,sojadrink,mandelmilch,mandeldrink,oat milk,soy milk,almond milk,pflanzendrink,reisdrink,rice drink,kokosdrink,coconut drink,erbsendrink,pea drink,oat drink,soy drink,almond drink\nmeatalt|Fleischersatz|meat substitute|fleischersatz,vegi-hack,veganes hack,vegan hack,vegi hack,vegan mince,plant-based mince,veggie mince,vegi-geschnetzeltes,veganes geschnetzeltes,vegan strips,sojaschnetzel,soja-schnetzel,soy chunks,textured soy,seitan,quorn,vegi-poulet,vegan chicken,plant-based chicken,vegi-burger,veggie burger,vegan burger,burger patty,vegi-nuggets,vegan nuggets,veggie nuggets,vegi-w\xFCrst,vegane w\xFCrst,vegan sausage,veggie sausage,vegi-cervelat,vegi-schnitzel,vegan schnitzel,veggie schnitzel,vegi-pl\xE4tzli,meat substitute,meat alternative,planted,veganes faschiert,vegane h\xE4hnchen,veggie-burger,veggie-nuggets,vegane schnitzel\nfalafel|Falafel|falafel|falafel\nvegmix|Gem\xFCsemischung|mixed vegetables|gem\xFCsemischung,gemuesemischung,wokgem\xFCse,wok vegetables,tiefk\xFChlgem\xFCse,suppengem\xFCse,gem\xFCsemix,mixed vegetables,frozen vegetables,stir-fry vegetables,soup vegetables,erbsli & r\xFCebli,erbsen & m\xF6hren,erbsen und karotten,peas & carrots,buttergem\xFCse,ratatouille,erbsen & karotten\nfruit|Fr\xFCchte|fruit|birne,orange,mandarine,clementine,traube,kiwi,mango,ananas,kirsche,kirschen,pfirsich,nektarine,aprikose,melone,zwetschge,pflaume,feige,granatapfel,rosine,dattel,trockenfr\xFCchte,pear,grape,pineapple,cherries,peach,nectarine,apricot,melon,plum,fig,pomegranate,raisin,date,dried fruit,fruchtsalat,fruit salad,orangensaft,orange juice,mandarin,marille,zwetschke\nrootveg|Wurzelgem\xFCse|root vegetables|pastinake,petersilienwurzel,topinambur,schwarzwurzel,parsnip,parsley root,jerusalem artichoke,salsify,steckr\xFCbe,rutabaga\nartichoke|Artischocken|artichokes|artischocke,artichoke\npickles|Essiggurken|pickles|essiggurke,cornichon,gew\xFCrzgurke,kapern,caper,pickle,mixed pickles,silberzwiebel,gurkerl\njam|Konfit\xFCre|jam|konfit\xFCre,konfituere,marmelade,gelee,jam,jelly,fruchtaufstrich,fruit spread,apfelmus,apple sauce,applesauce,compote,kompott\nketchup|Ketchup|ketchup|ketchup\nmayo|Mayonnaise|mayonnaise|mayonnaise,mayo,aioli,salatsauce,salad dressing,dressing,remoulade\nvinegar|Essig|vinegar|essig,vinegar,balsamico,balsamic,aceto,apfelessig,cider vinegar\noil|\xD6l|oil|oliven\xF6l,raps\xF6l,sonnenblumen\xF6l,sesam\xF6l,kokos\xF6l,brat\xF6l,olive oil,rapeseed oil,sunflower oil,sesame oil,coconut oil,cooking oil,speise\xF6l\nspices|Gew\xFCrze|spices|gew\xFCrz,gewuerz,paprikapulver,paprika edels\xFCss,kreuzk\xFCmmel,zimt,muskat,kurkuma,ingwerpulver,chiliflocken,cayenne,salz,pfeffer,kardamom,nelken,garam masala,spice,cumin,cinnamon,nutmeg,turmeric,salt,black pepper,chili flakes,paprika powder,smoked paprika,w\xFCrzmischung,seasoning,aromat\nbaking|Backzutaten|baking ingredients|backpulver,hefe,trockenhefe,vanillezucker,vanille,natron,gelatine,agar,baking powder,yeast,vanilla,baking soda\nmuesli|M\xFCesli|muesli|m\xFCesli,muesli,m\xFCsli,granola,cornflakes,knusperm\xFCesli,bircherm\xFCesli,bircher,crunchy,cereal\nreadymeal|Fertiggericht|ready meal|fertiggericht,tiefk\xFChlpizza,fertigpizza,frozen pizza,pizza margherita,fr\xFChlingsrolle,spring roll,gem\xFCsecurry fertig,ready meal,frozen meal,fertigsuppe,instant soup,instant noodles,quiche,frozen lasagne,gem\xFCse-lasagne fertig');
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
    var tmp_0 = p.m(0);
    var tmp_1 = p.m(1);
    var tmp_2 = p.m(2);
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(p.m(3), charArrayOf([_Char___init__impl__6a9atx(44)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_0 = _iterator__ex2g4s_1.k();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$5 = toString_1(trim_0(isCharSequence(item_0) ? item_0 : THROW_CCE()));
      destination_1.g(tmp$ret$5);
    }
    var tmp$ret$8 = new Item_1(tmp_0, tmp_1, tmp_2, destination_1);
    destination_0.g(tmp$ret$8);
  }
  // Inline function 'kotlin.collections.associateBy' call
  var capacity = coerceAtLeast_0(mapCapacity(collectionSizeOrDefault(destination_0, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination_2 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_2 = destination_0.i();
  while (_iterator__ex2g4s_2.j()) {
    var element_0 = _iterator__ex2g4s_2.k();
    var tmp$ret$11 = element_0.ov_1;
    destination_2.v3(tmp$ret$11, element_0);
  }
  tmp.nj_1 = destination_2;
  this.oj_1 = listOf('recipes');
  var tmp_3 = this;
  tmp_3.pj_1 = lazy(RecipeBook$DATA$delegate$lambda);
  var tmp_4 = this;
  // Inline function 'kotlin.collections.mapOf' call
  tmp_4.qj_1 = emptyMap();
  this.rj_1 = emptySet();
  this.sj_1 = Region_CH_getInstance();
  this.tj_1 = mapOf([to(Region_CH_getInstance(), mapOf([to('carrot', 'R\xFCebli'), to('pepper', 'Peperoni'), to('zucchini', 'Zucchetti'), to('cream', 'Rahm'), to('stock', 'Bouillon'), to('tomatocan', 'Pelati'), to('broccoli', 'Broccoli'), to('spaetzle', 'Sp\xE4tzli'), to('shortcrust', 'Kuchenteig'), to('beetroot', 'Randen'), to('chicken', 'Poulet'), to('turkey', 'Truthahn'), to('radish', 'Radiesli'), to('lettuce', 'Salat')])), to(Region_AT_getInstance(), mapOf([to('tomato', 'Paradeiser'), to('potato', 'Erd\xE4pfel'), to('cauliflower', 'Karfiol'), to('eggplant', 'Melanzani'), to('cream', 'Schlagobers'), to('quark', 'Topfen'), to('beetroot', 'Rote R\xFCben'), to('cabbage', 'Kraut'), to('spaetzle', 'Nockerl'), to('shortcrust', 'M\xFCrbteig'), to('beans', 'Fisolen'), to('stock', 'Suppe')])), to(Region_DE_getInstance(), mapOf([to('beetroot', 'Rote Bete'), to('spaetzle', 'Sp\xE4tzle'), to('shortcrust', 'M\xFCrbeteig')]))]);
}
protoOf(RecipeBook).sv = function () {
  var tmp0 = this.pj_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('DATA', 1, tmp, RecipeBook$_get_DATA_$ref_td5t7n(), null);
  return tmp0.q1();
};
protoOf(RecipeBook).tv = function (anyLanguage, minWord) {
  var name = Lang_getInstance().of(anyLanguage);
  var tmp0_safe_receiver = Pantry_getInstance().op(name);
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.fi_1;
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
  var tmp2_safe_receiver = FoodLexicon_getInstance().wj(name);
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp2_safe_receiver.hg_1;
  }
  return this.uv(name, minWord);
};
protoOf(RecipeBook).vr = function (anyLanguage, minWord, $super) {
  minWord = minWord === VOID ? 0 : minWord;
  return $super === VOID ? this.tv(anyLanguage, minWord) : $super.tv.call(this, anyLanguage, minWord);
};
protoOf(RecipeBook).uv = function (name, minWord) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var n = name.toLowerCase();
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = this.nj_1.v1();
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.map' call
    var this_0 = element.rv_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var tmp$ret$2 = to(item, element.ov_1);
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
    var w = element_0.z9();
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
    var w_0 = element_1.z9();
    var tmp;
    if (w_0.length <= 3) {
      var tmp0_0 = split(n, charArrayOf([_Char___init__impl__6a9atx(32), _Char___init__impl__6a9atx(45)]));
      var tmp$ret$11;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0_0, Collection)) {
          tmp_0 = tmp0_0.s();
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
      tmp = contains_3(n, w_0);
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
    var maxValue = maxElem.x9_1.length;
    do {
      var e = iterator.k();
      var v = e.x9_1.length;
      if (compareTo(maxValue, v) < 0) {
        maxElem = e;
        maxValue = v;
      }
    }
     while (iterator.j());
    tmp$ret$16 = maxElem;
  }
  var tmp0_safe_receiver = tmp$ret$16;
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.y9_1;
};
protoOf(RecipeBook).uj = function (name, minWord, $super) {
  minWord = minWord === VOID ? 0 : minWord;
  return $super === VOID ? this.uv(name, minWord) : $super.uv.call(this, name, minWord);
};
protoOf(RecipeBook).vv = function (ingredients) {
  // Inline function 'kotlin.collections.associateWith' call
  var this_0 = get_entries_2();
  var result = LinkedHashMap_init_$Create$_0(coerceAtLeast_0(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16));
  // Inline function 'kotlin.collections.associateWithTo' call
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp = IngredientList_getInstance();
    var tmp_0;
    if (element.equals(Diet_MEAT_getInstance())) {
      tmp_0 = ingredients;
    } else {
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = ingredients.i();
      while (_iterator__ex2g4s_0.j()) {
        var element_0 = _iterator__ex2g4s_0.k();
        if (DietGuard_getInstance().og(element_0.zn_1, element)) {
          destination.g(element_0);
        }
      }
      tmp_0 = destination;
    }
    var tmp$ret$3 = tmp.ur(tmp_0);
    result.v3(element, tmp$ret$3);
  }
  return result;
};
protoOf(RecipeBook).wv = function (text) {
  return this.sj_1.equals(Region_CH_getInstance()) ? replace(text, '\xDF', 'ss') : text;
};
protoOf(RecipeBook).xv = function (key, german) {
  if (!german) {
    var tmp0_safe_receiver = this.nj_1.t1(key);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qv_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = Lang_getInstance().qi(tmp1_safe_receiver);
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? key : tmp2_elvis_lhs;
  }
  var tmp3_safe_receiver = this.tj_1.t1(this.sj_1);
  var tmp4_elvis_lhs = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.t1(key);
  var tmp_0;
  if (tmp4_elvis_lhs == null) {
    var tmp5_safe_receiver = this.nj_1.t1(key);
    tmp_0 = tmp5_safe_receiver == null ? null : tmp5_safe_receiver.pv_1;
  } else {
    tmp_0 = tmp4_elvis_lhs;
  }
  var tmp6_elvis_lhs = tmp_0;
  var name = tmp6_elvis_lhs == null ? key : tmp6_elvis_lhs;
  return this.wv(name);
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
function setLanguage(name) {
  _init_properties_Shim_kt__t2kpjt();
  return Lang_getInstance().qs(valueOf(name));
}
function foodFrom(en) {
  _init_properties_Shim_kt__t2kpjt();
  return Lang_getInstance().qi(en);
}
function english(text, step) {
  _init_properties_Shim_kt__t2kpjt();
  return step ? Lang_getInstance().ts(text) : Lang_getInstance().ss(text);
}
function spoken_0(text) {
  _init_properties_Shim_kt__t2kpjt();
  return get_de() ? text : Lang_getInstance().jo(text);
}
function setResource(name, text) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.set' call
  get_resources().v3(name, text);
}
function understand(text) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.let' call
  var r = FoodListener_getInstance().yo(text, get_de(), Region_CH_getInstance());
  // Inline function 'kotlin.collections.map' call
  var this_0 = r.sl_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = 'have|' + item.zn_1 + '|' + item.ao_1;
    destination.g(tmp$ret$0);
  }
  var tmp = destination;
  // Inline function 'kotlin.collections.map' call
  var this_1 = r.tl_1;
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
  var this_2 = r.ul_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_1 = this_2.i();
  while (_iterator__ex2g4s_1.j()) {
    var item_1 = _iterator__ex2g4s_1.k();
    // Inline function 'kotlin.text.orEmpty' call
    var tmp0_elvis_lhs = r.vl_1.t1(item_1);
    var tmp$ret$7 = 'buy|' + item_1 + '|' + (tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
    destination_1.g(tmp$ret$7);
  }
  var tmp_1 = plus(tmp_0, destination_1);
  // Inline function 'kotlin.collections.map' call
  var this_3 = r.wl_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var _iterator__ex2g4s_2 = this_3.i();
  while (_iterator__ex2g4s_2.j()) {
    var item_2 = _iterator__ex2g4s_2.k();
    var tmp$ret$10 = 'used|' + item_2.zn_1 + '|' + item_2.ao_1;
    destination_2.g(tmp$ret$10);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_4 = plus(tmp_1, destination_2);
  return copyToArray(this_4);
}
function bookList() {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.map' call
  var this_0 = RecipeBook_getInstance().sv();
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp = 'b:' + item.ev_1.y9_1;
    var tmp_0 = RecipeBook_getInstance().wv(item.ev_1.x9_1);
    var tmp_1 = RecipeBook_getInstance().wv(item.fv_1.x9_1);
    var tmp_2 = item.nv();
    var tmp$ret$0 = joinToString_0(listOf_0([tmp, tmp_0, tmp_1, item.dv_1, item.bv_1.x1_1, item.cv_1.bw_1, joinToString_0(tmp_2, ',', VOID, VOID, VOID, VOID, bookList$lambda)]), '|');
    destination.g(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function cuisineNames() {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_entries_3();
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = item.bw_1;
    destination.g(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function applianceNames() {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_entries();
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = item.rc_1;
    destination.g(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function bookCheck(names) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(names.length);
  var inductionVariable = 0;
  var last = names.length;
  while (inductionVariable < last) {
    var item = names[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var tmp$ret$0 = new Ingredient(item);
    destination.g(tmp$ret$0);
  }
  var pantry = destination;
  var of = RecipeBook_getInstance().vv(pantry);
  // Inline function 'kotlin.collections.map' call
  var this_0 = RecipeBook_getInstance().sv();
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item_0 = _iterator__ex2g4s.k();
    var idx = getValue(of, item_0.bv_1);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_1 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = idx.i();
    while (_iterator__ex2g4s_0.j()) {
      var element = _iterator__ex2g4s_0.k();
      var tmp0 = item_0.mv();
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp;
        if (isInterface(tmp0, Collection)) {
          tmp = tmp0.s();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$3 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s_1 = tmp0.i();
        while (_iterator__ex2g4s_1.j()) {
          var element_0 = _iterator__ex2g4s_1.k();
          if (IngredientList_getInstance().wr(element_0, element)) {
            tmp$ret$3 = true;
            break $l$block_0;
          }
        }
        tmp$ret$3 = false;
      }
      if (tmp$ret$3) {
        destination_1.g(element);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_1, 10));
    var _iterator__ex2g4s_2 = destination_1.i();
    while (_iterator__ex2g4s_2.j()) {
      var item_1 = _iterator__ex2g4s_2.k();
      var tmp$ret$9;
      $l$block_1: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index = 0;
        var _iterator__ex2g4s_3 = pantry.i();
        while (_iterator__ex2g4s_3.j()) {
          var item_2 = _iterator__ex2g4s_3.k();
          if (item_2 === item_1.jr_1) {
            tmp$ret$9 = index;
            break $l$block_1;
          }
          index = index + 1 | 0;
        }
        tmp$ret$9 = -1;
      }
      var tmp$ret$10 = tmp$ret$9;
      destination_2.g(tmp$ret$10);
    }
    var used = destination_2;
    var tmp0_0 = item_0.mv();
    var tmp$ret$13;
    $l$block_2: {
      // Inline function 'kotlin.collections.count' call
      var tmp_0;
      if (isInterface(tmp0_0, Collection)) {
        tmp_0 = tmp0_0.s();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$13 = 0;
        break $l$block_2;
      }
      var count = 0;
      var _iterator__ex2g4s_4 = tmp0_0.i();
      while (_iterator__ex2g4s_4.j()) {
        var element_1 = _iterator__ex2g4s_4.k();
        var tmp_1;
        if (element_1.qq()) {
          var tmp$ret$14;
          $l$block_4: {
            // Inline function 'kotlin.collections.none' call
            var tmp_2;
            if (isInterface(idx, Collection)) {
              tmp_2 = idx.s();
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              tmp$ret$14 = true;
              break $l$block_4;
            }
            var _iterator__ex2g4s_5 = idx.i();
            while (_iterator__ex2g4s_5.j()) {
              var element_2 = _iterator__ex2g4s_5.k();
              if (IngredientList_getInstance().wr(element_1, element_2)) {
                tmp$ret$14 = false;
                break $l$block_4;
              }
            }
            tmp$ret$14 = true;
          }
          tmp_1 = tmp$ret$14;
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$13 = count;
    }
    var tmp$ret$17 = '' + tmp$ret$13 + '|' + joinToString_0(used, ',');
    destination_0.g(tmp$ret$17);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination_0);
}
function bookSteps(id) {
  _init_properties_Shim_kt__t2kpjt();
  var tmp0_safe_receiver = entry(id);
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.iv_1;
  var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.x9_1;
  var tmp;
  if (tmp2_safe_receiver == null) {
    tmp = null;
  } else {
    var tmp2_map_this = RecipeBook_getInstance();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp2_safe_receiver, 10));
    var _iterator__ex2g4s = tmp2_safe_receiver.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var tmp$ret$0 = tmp2_map_this.wv(item);
      destination.g(tmp$ret$0);
    }
    tmp = destination;
  }
  var tmp3_safe_receiver = tmp;
  var tmp_0;
  if (tmp3_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.collections.toTypedArray' call
    tmp_0 = copyToArray(tmp3_safe_receiver);
  }
  return tmp_0;
}
function bookLines(id, names, amounts, servings) {
  _init_properties_Shim_kt__t2kpjt();
  var tmp0_elvis_lhs = entry(id);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var e = tmp;
  var pantry = pantryOf(names, amounts);
  var factor = servings / 2.0;
  var tmp_0 = IngredientList_getInstance();
  var tmp_1 = e.mv();
  var tmp_2;
  if (e.bv_1.equals(Diet_MEAT_getInstance())) {
    tmp_2 = pantry;
  } else {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = pantry.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (DietGuard_getInstance().og(element.zn_1, e.bv_1)) {
        destination.g(element);
      }
    }
    tmp_2 = destination;
  }
  // Inline function 'kotlin.collections.associateBy' call
  var this_0 = tmp_0.xr(tmp_1, tmp_2, factor);
  var capacity = coerceAtLeast_0(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = this_0.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    var tmp$ret$4 = element_0.fr_1;
    destination_0.v3(tmp$ret$4, element_0);
  }
  var checks = destination_0;
  // Inline function 'kotlin.collections.map' call
  var this_1 = e.mv();
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_1 = this_1.i();
  while (_iterator__ex2g4s_1.j()) {
    var item = _iterator__ex2g4s_1.k();
    var c = checks.t1(item);
    var tmp_3 = RecipeBook_getInstance().wv(item.pi(get_de(), Region_CH_getInstance()));
    var tmp_4 = item.tq(get_de(), Region_CH_getInstance(), factor);
    var tmp_5 = item.oq_1 ? 1 : 0;
    var tmp1_safe_receiver = c == null ? null : c.gr_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.x1_1;
    var tmp_6 = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
    var tmp4_safe_receiver = c == null ? null : c.hr_1;
    var tmp_7;
    if (tmp4_safe_receiver == null) {
      tmp_7 = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp$ret$8;
      $l$block: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index = 0;
        var _iterator__ex2g4s_2 = pantry.i();
        while (_iterator__ex2g4s_2.j()) {
          var item_0 = _iterator__ex2g4s_2.k();
          if (item_0 === tmp4_safe_receiver) {
            tmp$ret$8 = index;
            break $l$block;
          }
          index = index + 1 | 0;
        }
        tmp$ret$8 = -1;
      }
      tmp_7 = tmp$ret$8;
    }
    var tmp5_elvis_lhs = tmp_7;
    var tmp_8 = tmp5_elvis_lhs == null ? -1 : tmp5_elvis_lhs;
    var tmp7_elvis_lhs = c == null ? null : c.ir_1;
    var tmp$ret$11 = joinToString_0(listOf_0([new Char(item.nq_1), tmp_3, tmp_4, tmp_5, tmp_6, tmp_8, tmp7_elvis_lhs == null ? '' : tmp7_elvis_lhs]), '|');
    destination_1.g(tmp$ret$11);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination_1);
}
function leftoverDays(id, names) {
  _init_properties_Shim_kt__t2kpjt();
  var tmp = LeftoverDays_getInstance();
  var tmp0_safe_receiver = entry(id);
  var tmp_0;
  if (tmp0_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.collections.map' call
    var this_0 = tmp0_safe_receiver.mv();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var tmp$ret$0 = item.pi(true, Region_DE_getInstance());
      destination.g(tmp$ret$0);
    }
    tmp_0 = plus_0(destination, tmp0_safe_receiver.ev_1.x9_1);
  }
  var tmp1_elvis_lhs = tmp_0;
  return tmp.qu(tmp1_elvis_lhs == null ? toList(names) : tmp1_elvis_lhs);
}
function amountLeft(have, used) {
  _init_properties_Shim_kt__t2kpjt();
  var tmp0_elvis_lhs = Amounts_getInstance().yc(have);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var a = tmp;
  var tmp1_elvis_lhs = Amounts_getInstance().yc(IngredientList_getInstance().vq(used));
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var b = tmp_0;
  var tmp_1;
  if (!(a.y9_1 === b.y9_1)) {
    tmp_1 = null;
  } else {
    var tmp2_elvis_lhs = Amounts_getInstance().dw(have, IngredientList_getInstance().vq(used));
    tmp_1 = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
  }
  return tmp_1;
}
function foodLabel(key) {
  _init_properties_Shim_kt__t2kpjt();
  return RecipeBook_getInstance().xv(key, get_de());
}
function foodName(name) {
  _init_properties_Shim_kt__t2kpjt();
  var tmp0_safe_receiver = FoodLexicon_getInstance().wj(name);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.pi(get_de(), Region_CH_getInstance());
}
function shelves() {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = Pantry_getInstance().kj_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.map' call
    var this_0 = element.ki_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var tmp0_elvis_lhs = item.fi_1;
      var key = tmp0_elvis_lhs == null ? RecipeBook_getInstance().vr(item.bi_1) : tmp0_elvis_lhs;
      var needs = contains_1(Companion_getInstance_18().mg_1, key) ? 'MEAT' : contains_1(Companion_getInstance_18().ng_1, key) ? 'FISH' : '';
      var tmp$ret$0 = joinToString_0(listOf_0([RecipeBook_getInstance().wv(element.ii_1) + '|' + element.ji_1, joinToString_0(listOf_0([RecipeBook_getInstance().wv(item.ci_1), item.bi_1, item.di_1, item.ei_1]), '|'), Companion_getInstance_15().ai(item, element).x1_1, needs]), ';');
      destination_0.g(tmp$ret$0);
    }
    var list = destination_0;
    addAll(destination, list);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function foodKinds() {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_entries_0();
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = item.x1_1 + '|' + item.ni_1;
    destination.g(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function guesses(text) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = FoodListener_getInstance().ap(text, get_de(), Region_CH_getInstance());
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var kind;
    switch (element.ol_1.y1_1) {
      case 0:
        kind = 'have';
        break;
      case 1:
        kind = 'gone';
        break;
      case 2:
        kind = 'buy';
        break;
      default:
        kind = null;
        break;
    }
    var tmp1_safe_receiver = kind;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = tmp1_safe_receiver + '|' + element.ml_1.zn_1 + '|' + element.ml_1.ao_1;
    }
    var tmp0_safe_receiver = tmp;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.g(tmp0_safe_receiver);
    }
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function tidy_0(name) {
  _init_properties_Shim_kt__t2kpjt();
  return FoodListener_getInstance().bp(name, get_de(), Region_CH_getInstance());
}
function forShopping(text) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.let' call
  var destruct = FoodListener_getInstance().zo(text, get_de(), Region_CH_getInstance());
  var sure = destruct.z9();
  var maybe = destruct.aa();
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(sure, 10));
  var _iterator__ex2g4s = sure.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = 'sure|' + item.zn_1 + '|' + item.ao_1;
    destination.g(tmp$ret$0);
  }
  var tmp = destination;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(maybe, 10));
  var _iterator__ex2g4s_0 = maybe.i();
  while (_iterator__ex2g4s_0.j()) {
    var item_0 = _iterator__ex2g4s_0.k();
    var tmp$ret$3 = 'maybe|' + item_0.zn_1 + '|' + item_0.ao_1;
    destination_0.g(tmp$ret$3);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_0 = plus(tmp, destination_0);
  return copyToArray(this_0);
}
function saidDates(text) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.let' call
  var s = Expiry_getInstance().xh(text);
  var tmp = listOf(s.tg_1);
  // Inline function 'kotlin.collections.map' call
  var this_0 = s.ug_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp_0;
    // Inline function 'kotlin.text.isEmpty' call
    var this_1 = item.wg_1;
    if (charSequenceLength(this_1) === 0) {
      tmp_0 = emptyList();
    } else {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = FoodListener_getInstance().xo(item.wg_1, get_de(), Region_CH_getInstance());
      // Inline function 'kotlin.collections.filterTo' call
      var destination_0 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = tmp0.i();
      while (_iterator__ex2g4s_0.j()) {
        var element = _iterator__ex2g4s_0.k();
        if (element.nl_1 >= 0.86 && element.pl()) {
          destination_0.g(element);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
      var _iterator__ex2g4s_1 = destination_0.i();
      while (_iterator__ex2g4s_1.j()) {
        var item_0 = _iterator__ex2g4s_1.k();
        var tmp$ret$4 = item_0.ml_1.zn_1;
        destination_1.g(tmp$ret$4);
      }
      tmp_0 = destination_1;
    }
    var foods = tmp_0;
    var tmp$ret$7 = item.vg_1.toString() + '|' + joinToString_0(item.xg_1 ? foods : takeLast(foods, 1), ';');
    destination.g(tmp$ret$7);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_2 = plus(tmp, destination);
  return copyToArray(this_2);
}
function foodKey(name) {
  _init_properties_Shim_kt__t2kpjt();
  return RecipeBook_getInstance().vr(name);
}
function placeNames() {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_entries_1();
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = item.x1_1 + '|' + item.zu_1;
    destination.g(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function usualPlace(name) {
  _init_properties_Shim_kt__t2kpjt();
  return Companion_getInstance_17().hi(name).x1_1 + '|' + Companion_getInstance_17().wu(name);
}
function useSoon(names, expires, places, opened, since, good) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.mapIndexed' call
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(names.length);
  var index = 0;
  var inductionVariable = 0;
  var last = names.length;
  while (inductionVariable < last) {
    var item = names[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var tmp$ret$0 = new Ingredient(item, '', expires[_unary__edvuaz], places[_unary__edvuaz], opened[_unary__edvuaz], since[_unary__edvuaz], good[_unary__edvuaz]);
    destination.g(tmp$ret$0);
  }
  var all = destination;
  // Inline function 'kotlin.collections.map' call
  var this_0 = Freshness_getInstance().wp(all);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item_0 = _iterator__ex2g4s.k();
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index_0 = 0;
      var _iterator__ex2g4s_0 = all.i();
      while (_iterator__ex2g4s_0.j()) {
        var item_1 = _iterator__ex2g4s_0.k();
        if (item_1 === item_0.cp_1) {
          tmp$ret$4 = index_0;
          break $l$block;
        }
        index_0 = index_0 + 1 | 0;
      }
      tmp$ret$4 = -1;
    }
    var tmp$ret$5 = '' + tmp$ret$4 + '|' + item_0.dp_1.toString() + '|' + (item_0.ep_1 ? 1 : 0) + '|' + item_0.fp_1;
    destination_0.g(tmp$ret$5);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination_0);
}
function stillGood(name, place) {
  _init_properties_Shim_kt__t2kpjt();
  return Freshness_getInstance().yp(new Ingredient(name, VOID, VOID, place));
}
function openUntil(name) {
  _init_properties_Shim_kt__t2kpjt();
  return OpenLife_getInstance().at(name);
}
function openedIn(text) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_0 = OpenLife_getInstance().bt(text, get_de());
  return copyToArray(this_0);
}
function readReceipt(texts, spots) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.mapIndexed' call
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(texts.length);
  var index = 0;
  var inductionVariable = 0;
  var last = texts.length;
  while (inductionVariable < last) {
    var item = texts[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var tmp$ret$0 = new Piece(item, spots[imul_0(4, _unary__edvuaz)], spots[imul_0(4, _unary__edvuaz) + 1 | 0], spots[imul_0(4, _unary__edvuaz) + 2 | 0], spots[imul_0(4, _unary__edvuaz) + 3 | 0]);
    destination.g(tmp$ret$0);
  }
  var pieces = destination;
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_0 = ReceiptReader_getInstance().ju(pieces);
  var tmp$ret$3 = copyToArray(this_0);
  return readReceiptLines(tmp$ret$3);
}
function readReceiptLines(rows) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.map' call
  var this_0 = ReceiptReader_getInstance().lu(toList(rows), get_de(), Region_CH_getInstance());
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = replace(item.et_1, '|', ' ') + '|' + item.ft_1 + '|' + (item.gt_1 ? 1 : 0);
    destination.g(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function ownLines(names, amounts, factor, pantryNames, pantryAmounts) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.mapIndexed' call
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(names.length);
  var index = 0;
  var inductionVariable = 0;
  var last = names.length;
  while (inductionVariable < last) {
    var item = names[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var amount = factor === 1.0 ? amounts[_unary__edvuaz] : IngredientList_getInstance().uq(amounts[_unary__edvuaz], factor);
    var key = RecipeBook_getInstance().vr(item);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var low = item.toLowerCase();
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var inductionVariable_0 = 0;
      var last_0 = pantryNames.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var it = pantryNames[index_0];
          if (equals_0(it, item, true)) {
            tmp$ret$3 = index_0;
            break $l$block;
          }
        }
         while (inductionVariable_0 <= last_0);
      tmp$ret$3 = -1;
    }
    // Inline function 'kotlin.takeIf' call
    var this_0 = tmp$ret$3;
    var tmp;
    if (this_0 >= 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      var tmp$ret$11;
      $l$block_0: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var inductionVariable_1 = 0;
        var last_1 = pantryNames.length - 1 | 0;
        if (inductionVariable_1 <= last_1)
          do {
            var index_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var p = pantryNames[index_1];
            var tmp_1;
            if (!(key == null)) {
              tmp_1 = RecipeBook_getInstance().vr(p) == key;
            } else {
              var tmp_2;
              if (p.length >= 3) {
                // Inline function 'kotlin.text.lowercase' call
                // Inline function 'kotlin.js.asDynamic' call
                // Inline function 'kotlin.let' call
                var it_0 = p.toLowerCase();
                tmp_2 = contains_3(low, it_0) || contains_3(it_0, low);
              } else {
                tmp_2 = false;
              }
              tmp_1 = tmp_2;
            }
            if (tmp_1) {
              tmp$ret$11 = index_1;
              break $l$block_0;
            }
          }
           while (inductionVariable_1 <= last_1);
        tmp$ret$11 = -1;
      }
      tmp_0 = tmp$ret$11;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var at = tmp_0;
    var need = Amounts_getInstance().yc(IngredientList_getInstance().vq(amount));
    var have = at >= 0 ? Amounts_getInstance().yc(IngredientList_getInstance().vq(pantryAmounts[at])) : null;
    var short = !(need == null) && !(have == null) && need.y9_1 === have.y9_1 && have.x9_1 + 1.0E-4 < need.x9_1;
    var tmp$ret$12 = joinToString_0(listOf_0([amount, at < 0 ? 'MISSING' : short ? 'SHORT' : 'HAVE', at, short ? Amounts_getInstance().qr(ensureNotNull(need).x9_1 - ensureNotNull(have).x9_1, need.y9_1) : '']), '|');
    destination.g(tmp$ret$12);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function dietOf(texts) {
  _init_properties_Shim_kt__t2kpjt();
  return DietGuard_getInstance().pe(toList(texts)).x1_1;
}
function weekNeeds(ids, servings, names, amounts) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.mapIndexedNotNull' call
  // Inline function 'kotlin.collections.mapIndexedNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var inductionVariable = 0;
  var last = ids.length;
  while (inductionVariable < last) {
    var item = ids[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var tmp0_safe_receiver = entry(item);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = to(tmp0_safe_receiver.mv(), servings[_unary__edvuaz] > 0 ? servings[_unary__edvuaz] / 2.0 : 1.0);
    }
    var tmp0_safe_receiver_0 = tmp;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.g(tmp0_safe_receiver_0);
    }
  }
  var dishes = destination;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = IngredientList_getInstance().yr(IngredientList_getInstance().tr(dishes), pantryOf(names, amounts));
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (!element.gr_1.equals(State_HAVE_getInstance_0())) {
      destination_0.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
  var _iterator__ex2g4s_0 = destination_0.i();
  while (_iterator__ex2g4s_0.j()) {
    var item_0 = _iterator__ex2g4s_0.k();
    var tmp$ret$12 = RecipeBook_getInstance().wv(item_0.fr_1.pi(get_de(), Region_CH_getInstance())) + '|' + (item_0.gr_1.equals(State_SHORT_getInstance()) ? item_0.ir_1 : item_0.fr_1.xq(get_de(), Region_CH_getInstance()));
    destination_1.g(tmp$ret$12);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination_1);
}
function fitsDiet(name, diet) {
  _init_properties_Shim_kt__t2kpjt();
  var tmp0 = get_entries_2();
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (element.x1_1 === diet) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  var tmp0_safe_receiver = tmp$ret$1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = DietGuard_getInstance().og(name, tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? true : tmp1_elvis_lhs;
}
function resource(name) {
  _init_properties_Shim_kt__t2kpjt();
  return getValue(get_resources(), name);
}
function Math_0() {
}
protoOf(Math_0).ku = function (v) {
  return v / 180 * 3.141592653589793;
};
protoOf(Math_0).sn = function (v) {
  return round(v);
};
protoOf(Math_0).rn = function (v) {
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
    _this__u8e3s4.v3(k, v);
  }
  return old;
}
function get_de() {
  _init_properties_Shim_kt__t2kpjt();
  return Lang_getInstance().re_1.equals(AppLanguage_DE_getInstance());
}
function decomposed(s) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.js.asDynamic' call
  var tmp = s.normalize('NFD');
  // Inline function 'kotlin.text.filter' call
  var tmp0 = (!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : THROW_CCE();
  // Inline function 'kotlin.text.filterTo' call
  var destination = StringBuilder_init_$Create$_0();
  var inductionVariable = 0;
  var last = charSequenceLength(tmp0);
  if (inductionVariable < last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = charSequenceGet(tmp0, index);
      if (!(_Char___init__impl__6a9atx(768) <= element ? element <= _Char___init__impl__6a9atx(879) : false)) {
        destination.w6(element);
      }
    }
     while (inductionVariable < last);
  return destination.toString();
}
function oneDigit(v) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.math.floor' call
  var x = v * 10 + 0.5 + 1.0E-9;
  // Inline function 'kotlin.let' call
  var it = (Math.floor(x) / 10).toString();
  return contains_2(it, _Char___init__impl__6a9atx(46)) ? it : it + '.0';
}
function pantryOf(names, amounts) {
  _init_properties_Shim_kt__t2kpjt();
  // Inline function 'kotlin.collections.mapIndexed' call
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(names.length);
  var index = 0;
  var inductionVariable = 0;
  var last = names.length;
  while (inductionVariable < last) {
    var item = names[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var tmp$ret$0 = new Ingredient(item, amounts[_unary__edvuaz]);
    destination.g(tmp$ret$0);
  }
  return destination;
}
function entry(id) {
  _init_properties_Shim_kt__t2kpjt();
  var tmp0_elvis_lhs = RecipeBook_getInstance().qj_1.t1(id);
  // Inline function 'kotlin.let' call
  var n = removePrefix(tmp0_elvis_lhs == null ? id : tmp0_elvis_lhs, 'b:');
  var tmp0 = RecipeBook_getInstance().sv();
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (element.ev_1.y9_1 === n) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  return tmp$ret$1;
}
function bookList$lambda(it) {
  _init_properties_Shim_kt__t2kpjt();
  return it.rc_1;
}
var properties_initialized_Shim_kt_xy0knv;
function _init_properties_Shim_kt__t2kpjt() {
  if (!properties_initialized_Shim_kt_xy0knv) {
    properties_initialized_Shim_kt_xy0knv = true;
    resources = HashMap_init_$Create$();
  }
}
function germanBelow1000($this, w) {
  var h = indexOf_3(w, 'hundert');
  if (h >= 0) {
    var head = substring(w, 0, h);
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(head) === 0) {
      tmp = 1;
    } else {
      var tmp0_safe_receiver = $this.ko_1.t1(head);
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
  var tmp0_safe_receiver = $this.ko_1.t1(w);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  var tmp1_safe_receiver = $this.lo_1.t1(w);
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp1_safe_receiver;
  }
  var u = indexOf_3(w, 'und');
  if (u > 0) {
    var tmp2_safe_receiver = $this.ko_1.t1(substring(w, 0, u));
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
    var tmp4_elvis_lhs = $this.lo_1.t1(substring_0(w, u + 3 | 0));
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
function french($this, n) {
  return n === 1000 ? 'mille' : n >= 100 ? (n < 200 ? 'cent' : $this.no_1.m((n / 100 | 0) - 1 | 0) + ' cent' + ((n % 100 | 0) === 0 ? 's' : '')) + ((n % 100 | 0) === 0 ? '' : ' ' + french($this, n % 100 | 0)) : n < 20 ? $this.no_1.m(n - 1 | 0) : (n % 10 | 0) === 0 ? getValue($this.oo_1, n / 10 | 0) : (n % 10 | 0) === 1 ? getValue($this.oo_1, n / 10 | 0) + ' et un' : getValue($this.oo_1, n / 10 | 0) + '-' + $this.no_1.m((n % 10 | 0) - 1 | 0);
}
function italian($this, n) {
  var tmp;
  if (n === 1000) {
    tmp = 'mille';
  } else if (n >= 100) {
    tmp = (n < 200 ? '' : $this.po_1.m((n / 100 | 0) - 1 | 0)) + 'cento' + ((n % 100 | 0) === 0 ? '' : italian($this, n % 100 | 0));
  } else if (n < 20) {
    tmp = $this.po_1.m(n - 1 | 0);
  } else if ((n % 10 | 0) === 0) {
    tmp = $this.qo_1.m((n / 10 | 0) - 2 | 0);
  } else {
    // Inline function 'kotlin.let' call
    var it = $this.qo_1.m((n / 10 | 0) - 2 | 0);
    tmp = ((n % 10 | 0) === 1 || (n % 10 | 0) === 8 ? dropLast(it, 1) : it) + $this.po_1.m((n % 10 | 0) - 1 | 0);
  }
  return tmp;
}
function spanish($this, n) {
  return n === 1000 ? 'mil' : n === 100 ? 'cien' : n >= 100 ? $this.to_1.m((n / 100 | 0) - 1 | 0) + ((n % 100 | 0) === 0 ? '' : ' ' + spanish($this, n % 100 | 0)) : n < 30 ? $this.ro_1.m(n - 1 | 0) : (n % 10 | 0) === 0 ? $this.so_1.m((n / 10 | 0) - 3 | 0) : $this.so_1.m((n / 10 | 0) - 3 | 0) + ' y ' + $this.ro_1.m((n % 10 | 0) - 1 | 0);
}
function SpokenNumbers() {
  SpokenNumbers_instance = this;
  this.ko_1 = mapOf([to('null', 0), to('eins', 1), to('ein', 1), to('eine', 1), to('zwei', 2), to('drei', 3), to('vier', 4), to('f\xFCnf', 5), to('sechs', 6), to('sieben', 7), to('acht', 8), to('neun', 9), to('zehn', 10), to('elf', 11), to('zw\xF6lf', 12), to('dreizehn', 13), to('vierzehn', 14), to('f\xFCnfzehn', 15), to('sechzehn', 16), to('siebzehn', 17), to('achtzehn', 18), to('neunzehn', 19)]);
  this.lo_1 = mapOf([to('zwanzig', 20), to('drei\xDFig', 30), to('dreissig', 30), to('vierzig', 40), to('f\xFCnfzig', 50), to('sechzig', 60), to('siebzig', 70), to('achtzig', 80), to('neunzig', 90)]);
  this.mo_1 = mapOf([to('zero', 0), to('one', 1), to('two', 2), to('three', 3), to('four', 4), to('five', 5), to('six', 6), to('seven', 7), to('eight', 8), to('nine', 9), to('ten', 10), to('eleven', 11), to('twelve', 12), to('thirteen', 13), to('fourteen', 14), to('fifteen', 15), to('sixteen', 16), to('seventeen', 17), to('eighteen', 18), to('nineteen', 19), to('twenty', 20), to('thirty', 30), to('forty', 40), to('fifty', 50), to('sixty', 60), to('seventy', 70), to('eighty', 80), to('ninety', 90)]);
  this.no_1 = split('un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf', charArrayOf([_Char___init__impl__6a9atx(32)]));
  this.oo_1 = mapOf([to(2, 'vingt'), to(3, 'trente'), to(4, 'quarante'), to(5, 'cinquante'), to(6, 'soixante'), to(7, 'septante'), to(8, 'huitante'), to(9, 'nonante')]);
  this.po_1 = split('uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove', charArrayOf([_Char___init__impl__6a9atx(32)]));
  this.qo_1 = listOf_0(['venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta']);
  this.ro_1 = split('uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince diecis\xE9is diecisiete dieciocho diecinueve veinte veintiuno veintid\xF3s veintitr\xE9s veinticuatro veinticinco veintis\xE9is veintisiete veintiocho veintinueve', charArrayOf([_Char___init__impl__6a9atx(32)]));
  this.so_1 = listOf_0(['treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']);
  this.to_1 = listOf_0(['ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos']);
}
protoOf(SpokenNumbers).ew = function (w) {
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(w) === 0)
    return null;
  var t = indexOf_3(w, 'tausend');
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
protoOf(SpokenNumbers).ms = function (n, l) {
  switch (l.y1_1) {
    case 5:
      return french(this, n);
    case 6:
      return italian(this, n);
    default:
      return spanish(this, n);
  }
};
protoOf(SpokenNumbers).ns = function (n) {
  return (70 <= n ? n <= 79 : false) ? n === 71 ? 'soixante et onze' : 'soixante-' + this.no_1.m(n - 61 | 0) : n === 80 ? 'quatre-vingts' : 'quatre-vingt-' + this.no_1.m(n - 81 | 0);
};
protoOf(SpokenNumbers).uo = function (text) {
  // Inline function 'kotlin.text.trim' call
  var tmp0 = toString_1(trim_0(isCharSequence(text) ? text : THROW_CCE()));
  // Inline function 'kotlin.text.split' call
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = Regex_init_$Create$_0('\\s+').h8(tmp0, 0);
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
    var w = words.m(i).toLowerCase();
    var j = i;
    var total = 0;
    var current = 0;
    var any = false;
    $l$loop: while (j < words.l()) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var x = words.m(j).toLowerCase();
      var small = this.mo_1.t1(x);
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
              var tmp$ret$14 = words.m(j + 1 | 0).toLowerCase();
              tmp_0 = this.mo_1.r1(tmp$ret$14);
            } else {
              tmp_0 = false;
            }
            if (!tmp_0) {
              var tmp_1;
              if ((x === 'a' || x === 'an') && j === i && (j + 1 | 0) < words.l()) {
                var tmp_2 = setOf_0(['hundred', 'thousand']);
                // Inline function 'kotlin.text.lowercase' call
                // Inline function 'kotlin.js.asDynamic' call
                var tmp$ret$16 = words.m(j + 1 | 0).toLowerCase();
                tmp_1 = tmp_2.n(tmp$ret$16);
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
    var de = setOf_0(['ein', 'eine', 'einen', 'einem', 'einer']).n(w) ? null : this.ew(w);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = !(de == null) ? de.toString() : words.m(i);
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
var AppLanguage_SYSTEM_instance;
var AppLanguage_DE_instance;
var AppLanguage_EN_instance;
var AppLanguage_EN_GB_instance;
var AppLanguage_EN_AU_instance;
var AppLanguage_FR_instance;
var AppLanguage_IT_instance;
var AppLanguage_ES_instance;
function valueOf(value) {
  switch (value) {
    case 'SYSTEM':
      return AppLanguage_SYSTEM_getInstance();
    case 'DE':
      return AppLanguage_DE_getInstance();
    case 'EN':
      return AppLanguage_EN_getInstance();
    case 'EN_GB':
      return AppLanguage_EN_GB_getInstance();
    case 'EN_AU':
      return AppLanguage_EN_AU_getInstance();
    case 'FR':
      return AppLanguage_FR_getInstance();
    case 'IT':
      return AppLanguage_IT_getInstance();
    case 'ES':
      return AppLanguage_ES_getInstance();
    default:
      AppLanguage_initEntries();
      THROW_IAE('No enum constant pantry.AppLanguage.' + value);
      break;
  }
}
var AppLanguage_entriesInitialized;
function AppLanguage_initEntries() {
  if (AppLanguage_entriesInitialized)
    return Unit_instance;
  AppLanguage_entriesInitialized = true;
  AppLanguage_SYSTEM_instance = new AppLanguage('SYSTEM', 0, '', '', '');
  AppLanguage_DE_instance = new AppLanguage('DE', 1, 'de-DE', 'Deutsch', 'German');
  AppLanguage_EN_instance = new AppLanguage('EN', 2, 'en-US', 'English (US)', 'American English');
  AppLanguage_EN_GB_instance = new AppLanguage('EN_GB', 3, 'en-GB', 'English (UK)', 'British English');
  AppLanguage_EN_AU_instance = new AppLanguage('EN_AU', 4, 'en-AU', 'English (Australia)', 'Australian English');
  AppLanguage_FR_instance = new AppLanguage('FR', 5, 'fr-FR', 'Fran\xE7ais', 'French', true);
  AppLanguage_IT_instance = new AppLanguage('IT', 6, 'it-IT', 'Italiano', 'Italian', true);
  AppLanguage_ES_instance = new AppLanguage('ES', 7, 'es-ES', 'Espa\xF1ol', 'Spanish', true);
}
function AppLanguage(name, ordinal, tag, own, promptName, file) {
  file = file === VOID ? false : file;
  Enum.call(this, name, ordinal);
  this.hs_1 = tag;
  this.is_1 = own;
  this.js_1 = promptName;
  this.ks_1 = file;
}
protoOf(AppLanguage).ls = function () {
  return substringBefore(this.hs_1, _Char___init__impl__6a9atx(45));
};
function Amounts() {
  Amounts_instance = this;
  this.rp_1 = Regex_init_$Create$_0('^\\s*(\\d+(?:[.,]\\d+)?)\\s*(.*)$');
  this.sp_1 = mapOf([to('g', to('g', 1.0)), to('gramm', to('g', 1.0)), to('gr', to('g', 1.0)), to('kg', to('g', 1000.0)), to('kilo', to('g', 1000.0)), to('ml', to('ml', 1.0)), to('dl', to('ml', 100.0)), to('cl', to('ml', 10.0)), to('l', to('ml', 1000.0)), to('liter', to('ml', 1000.0)), to('', to('', 1.0)), to('st\xFCck', to('', 1.0)), to('stk', to('', 1.0)), to('pcs', to('', 1.0))]);
}
protoOf(Amounts).yc = function (text) {
  // Inline function 'kotlin.text.trim' call
  var tmp$ret$0 = toString_1(trim_0(isCharSequence(text) ? text : THROW_CCE()));
  var tmp0_elvis_lhs = this.rp_1.y7(tmp$ret$0);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var m = tmp;
  var tmp1_elvis_lhs = toDoubleOrNull(replace_0(m.y8().m(1), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(46)));
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var n = tmp_0;
  // Inline function 'kotlin.text.trim' call
  var this_0 = m.y8().m(2);
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$3 = toString_1(trim_0(isCharSequence(this_0) ? this_0 : THROW_CCE())).toLowerCase();
  var tmp2_elvis_lhs = this.sp_1.t1(tmp$ret$3);
  var tmp_1;
  if (tmp2_elvis_lhs == null) {
    return null;
  } else {
    tmp_1 = tmp2_elvis_lhs;
  }
  var _destruct__k2r9zo = tmp_1;
  var unit = _destruct__k2r9zo.z9();
  var f = _destruct__k2r9zo.aa();
  return to(n * f, unit);
};
protoOf(Amounts).qr = function (value, unit) {
  var _destruct__k2r9zo = unit === 'g' && value >= 1000 ? to(value / 1000, 'kg') : unit === 'ml' && value >= 1000 ? to(value / 1000, 'l') : to(value, unit);
  var v = _destruct__k2r9zo.z9();
  var u = _destruct__k2r9zo.aa();
  var num = v === roundToInt(v) ? roundToInt(v).toString() : replace_0(oneDigit(v), _Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(44));
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(u) === 0) {
    tmp = num;
  } else {
    tmp = num + ' ' + u;
  }
  return tmp;
};
protoOf(Amounts).dw = function (have, used) {
  if (isBlank(used))
    return have;
  // Inline function 'kotlin.text.ifBlank' call
  var tmp;
  if (isBlank(have)) {
    tmp = '1';
  } else {
    tmp = have;
  }
  var tmp$ret$1 = tmp;
  var tmp0_elvis_lhs = this.yc(tmp$ret$1);
  var tmp_0;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp0_elvis_lhs;
  }
  var a = tmp_0;
  var tmp1_elvis_lhs = this.yc(used);
  var tmp_1;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_1 = tmp1_elvis_lhs;
  }
  var b = tmp_1;
  if (!(a.y9_1 === b.y9_1))
    return null;
  var left = a.x9_1 - b.x9_1;
  return left <= 1.0E-4 ? null : this.qr(left, a.y9_1);
};
protoOf(Amounts).mu = function (a, b) {
  var tmp0_elvis_lhs = this.yc(a);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var x = tmp;
  var tmp1_elvis_lhs = this.yc(b);
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var y = tmp_0;
  return isBlank(a) || isBlank(b) || !(x.y9_1 === y.y9_1) ? null : this.qr(x.x9_1 + y.x9_1, x.y9_1);
};
protoOf(Amounts).tp = function (iso, today) {
  // Inline function 'kotlin.runCatching' call
  var tmp;
  try {
    // Inline function 'kotlin.Companion.success' call
    var value = DAYS_instance.rd(today, Companion_instance_12.yc(iso));
    tmp = _Result___init__impl__xyqfz8(value);
  } catch ($p) {
    var tmp_0;
    if ($p instanceof Error) {
      var e = $p;
      // Inline function 'kotlin.Companion.failure' call
      tmp_0 = _Result___init__impl__xyqfz8(createFailure(e));
    } else {
      throw $p;
    }
    tmp = tmp_0;
  }
  // Inline function 'kotlin.Result.getOrNull' call
  var this_0 = tmp;
  var tmp_1;
  if (_Result___get_isFailure__impl__jpiriv(this_0)) {
    tmp_1 = null;
  } else {
    var tmp_2 = _Result___get_value__impl__bjfvqg(this_0);
    tmp_1 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
  }
  return tmp_1;
};
var Amounts_instance;
function Amounts_getInstance() {
  if (Amounts_instance == null)
    new Amounts();
  return Amounts_instance;
}
var Diet_MEAT_instance;
var Diet_FISH_instance;
var Diet_VEGETARIAN_instance;
var Diet_VEGAN_instance;
function Companion_18() {
  Companion_instance_18 = this;
  this.mg_1 = setOf_0(['beef', 'veal', 'pork', 'lamb', 'game', 'mince', 'chicken', 'turkey', 'duck', 'bacon', 'ham', 'sausage']);
  this.ng_1 = setOf_0(['fish', 'salmon', 'tuna', 'shrimp', 'mussels', 'squid']);
}
var Companion_instance_18;
function Companion_getInstance_18() {
  Diet_initEntries();
  if (Companion_instance_18 == null)
    new Companion_18();
  return Companion_instance_18;
}
function values_2() {
  return [Diet_MEAT_getInstance(), Diet_FISH_getInstance(), Diet_VEGETARIAN_getInstance(), Diet_VEGAN_getInstance()];
}
function get_entries_2() {
  if ($ENTRIES_2 == null)
    $ENTRIES_2 = enumEntries(values_2());
  return $ENTRIES_2;
}
var Diet_entriesInitialized;
function Diet_initEntries() {
  if (Diet_entriesInitialized)
    return Unit_instance;
  Diet_entriesInitialized = true;
  Diet_MEAT_instance = new Diet('MEAT', 0, 'Meals may include meat and fish.');
  Diet_FISH_instance = new Diet('FISH', 1, 'All meals must be free of meat and poultry; fish, seafood, dairy and eggs are fine.');
  Diet_VEGETARIAN_instance = new Diet('VEGETARIAN', 2, 'All meals must be vegetarian: no meat, fish, gelatine or fish sauce; dairy and eggs are fine.');
  Diet_VEGAN_instance = new Diet('VEGAN', 3, 'All meals must be vegan: no meat, fish, dairy, eggs, honey, gelatine or any other animal product.');
  Companion_getInstance_18();
}
var $ENTRIES_2;
function Diet(name, ordinal, promptText) {
  Enum.call(this, name, ordinal);
  this.rg_1 = promptText;
}
protoOf(Diet).sg = function (dish) {
  return dish.y1_1 >= this.y1_1;
};
var Cuisine_GERMAN_instance;
var Cuisine_EUROPE_EAST_instance;
var Cuisine_ITALIAN_instance;
var Cuisine_MEDITERRANEAN_instance;
var Cuisine_FRENCH_instance;
var Cuisine_SPANISH_instance;
var Cuisine_MIDDLE_EAST_instance;
var Cuisine_INDIAN_instance;
var Cuisine_CHINESE_instance;
var Cuisine_JAPANESE_instance;
var Cuisine_THAI_instance;
var Cuisine_MEXICAN_instance;
var Cuisine_AMERICAN_instance;
var Cuisine_AFRICAN_instance;
function values_3() {
  return [Cuisine_GERMAN_getInstance(), Cuisine_EUROPE_EAST_getInstance(), Cuisine_ITALIAN_getInstance(), Cuisine_MEDITERRANEAN_getInstance(), Cuisine_FRENCH_getInstance(), Cuisine_SPANISH_getInstance(), Cuisine_MIDDLE_EAST_getInstance(), Cuisine_INDIAN_getInstance(), Cuisine_CHINESE_getInstance(), Cuisine_JAPANESE_getInstance(), Cuisine_THAI_getInstance(), Cuisine_MEXICAN_getInstance(), Cuisine_AMERICAN_getInstance(), Cuisine_AFRICAN_getInstance()];
}
function valueOf_0(value) {
  switch (value) {
    case 'GERMAN':
      return Cuisine_GERMAN_getInstance();
    case 'EUROPE_EAST':
      return Cuisine_EUROPE_EAST_getInstance();
    case 'ITALIAN':
      return Cuisine_ITALIAN_getInstance();
    case 'MEDITERRANEAN':
      return Cuisine_MEDITERRANEAN_getInstance();
    case 'FRENCH':
      return Cuisine_FRENCH_getInstance();
    case 'SPANISH':
      return Cuisine_SPANISH_getInstance();
    case 'MIDDLE_EAST':
      return Cuisine_MIDDLE_EAST_getInstance();
    case 'INDIAN':
      return Cuisine_INDIAN_getInstance();
    case 'CHINESE':
      return Cuisine_CHINESE_getInstance();
    case 'JAPANESE':
      return Cuisine_JAPANESE_getInstance();
    case 'THAI':
      return Cuisine_THAI_getInstance();
    case 'MEXICAN':
      return Cuisine_MEXICAN_getInstance();
    case 'AMERICAN':
      return Cuisine_AMERICAN_getInstance();
    case 'AFRICAN':
      return Cuisine_AFRICAN_getInstance();
    default:
      Cuisine_initEntries();
      THROW_IAE('No enum constant pantry.Cuisine.' + value);
      break;
  }
}
function get_entries_3() {
  if ($ENTRIES_3 == null)
    $ENTRIES_3 = enumEntries(values_3());
  return $ENTRIES_3;
}
var Cuisine_entriesInitialized;
function Cuisine_initEntries() {
  if (Cuisine_entriesInitialized)
    return Unit_instance;
  Cuisine_entriesInitialized = true;
  Cuisine_GERMAN_instance = new Cuisine('GERMAN', 0, 'German / Swiss / Austrian home cooking', 'Deutsch & Schweiz', 'German & Swiss');
  Cuisine_EUROPE_EAST_instance = new Cuisine('EUROPE_EAST', 1, 'Eastern European / Nordic / British', 'Ost- & Nordeuropa', 'Eastern & Northern Europe');
  Cuisine_ITALIAN_instance = new Cuisine('ITALIAN', 2, 'Italian', 'Italienisch', 'Italian');
  Cuisine_MEDITERRANEAN_instance = new Cuisine('MEDITERRANEAN', 3, 'Mediterranean / Greek', 'Mediterran', 'Mediterranean');
  Cuisine_FRENCH_instance = new Cuisine('FRENCH', 4, 'French', 'Franz\xF6sisch', 'French');
  Cuisine_SPANISH_instance = new Cuisine('SPANISH', 5, 'Spanish', 'Spanisch', 'Spanish');
  Cuisine_MIDDLE_EAST_instance = new Cuisine('MIDDLE_EAST', 6, 'Middle Eastern / Turkish', 'Orientalisch', 'Middle Eastern');
  Cuisine_INDIAN_instance = new Cuisine('INDIAN', 7, 'Indian', 'Indisch', 'Indian');
  Cuisine_CHINESE_instance = new Cuisine('CHINESE', 8, 'Chinese', 'Chinesisch', 'Chinese');
  Cuisine_JAPANESE_instance = new Cuisine('JAPANESE', 9, 'Japanese / Korean', 'Japanisch & Koreanisch', 'Japanese & Korean');
  Cuisine_THAI_instance = new Cuisine('THAI', 10, 'Thai / Vietnamese / Southeast Asian', 'S\xFCdostasiatisch', 'Southeast Asian');
  Cuisine_MEXICAN_instance = new Cuisine('MEXICAN', 11, 'Mexican / Latin American', 'Mexiko & Lateinamerika', 'Mexican & Latin American');
  Cuisine_AMERICAN_instance = new Cuisine('AMERICAN', 12, 'American', 'Amerikanisch', 'American');
  Cuisine_AFRICAN_instance = new Cuisine('AFRICAN', 13, 'African', 'Afrikanisch', 'African');
}
var $ENTRIES_3;
function Cuisine(name, ordinal, promptName, de, en) {
  Enum.call(this, name, ordinal);
  this.aw_1 = promptName;
  this.bw_1 = de;
  this.cw_1 = en;
}
function Ingredient(name, amount, expires, place, opened, since, good) {
  amount = amount === VOID ? '' : amount;
  expires = expires === VOID ? '' : expires;
  place = place === VOID ? '' : place;
  opened = opened === VOID ? '' : opened;
  since = since === VOID ? '' : since;
  good = good === VOID ? '' : good;
  this.zn_1 = name;
  this.ao_1 = amount;
  this.bo_1 = expires;
  this.co_1 = place;
  this.do_1 = opened;
  this.eo_1 = since;
  this.fo_1 = good;
}
protoOf(Ingredient).qp = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = listOf_0([this.bo_1, this.do_1]);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(element) > 0) {
      tmp = !(element === '9999-12-31');
    } else {
      tmp = false;
    }
    if (tmp) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = minOrNull(destination);
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
protoOf(Ingredient).fw = function (name, amount, expires, place, opened, since, good) {
  return new Ingredient(name, amount, expires, place, opened, since, good);
};
protoOf(Ingredient).wo = function (name, amount, expires, place, opened, since, good, $super) {
  name = name === VOID ? this.zn_1 : name;
  amount = amount === VOID ? this.ao_1 : amount;
  expires = expires === VOID ? this.bo_1 : expires;
  place = place === VOID ? this.co_1 : place;
  opened = opened === VOID ? this.do_1 : opened;
  since = since === VOID ? this.eo_1 : since;
  good = good === VOID ? this.fo_1 : good;
  return $super === VOID ? this.fw(name, amount, expires, place, opened, since, good) : $super.fw.call(this, name, amount, expires, place, opened, since, good);
};
protoOf(Ingredient).toString = function () {
  return 'Ingredient(name=' + this.zn_1 + ', amount=' + this.ao_1 + ', expires=' + this.bo_1 + ', place=' + this.co_1 + ', opened=' + this.do_1 + ', since=' + this.eo_1 + ', good=' + this.fo_1 + ')';
};
protoOf(Ingredient).hashCode = function () {
  var result = getStringHashCode(this.zn_1);
  result = imul_0(result, 31) + getStringHashCode(this.ao_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.bo_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.co_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.do_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.eo_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.fo_1) | 0;
  return result;
};
protoOf(Ingredient).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Ingredient))
    return false;
  if (!(this.zn_1 === other.zn_1))
    return false;
  if (!(this.ao_1 === other.ao_1))
    return false;
  if (!(this.bo_1 === other.bo_1))
    return false;
  if (!(this.co_1 === other.co_1))
    return false;
  if (!(this.do_1 === other.do_1))
    return false;
  if (!(this.eo_1 === other.eo_1))
    return false;
  if (!(this.fo_1 === other.fo_1))
    return false;
  return true;
};
function AppLanguage_SYSTEM_getInstance() {
  AppLanguage_initEntries();
  return AppLanguage_SYSTEM_instance;
}
function AppLanguage_DE_getInstance() {
  AppLanguage_initEntries();
  return AppLanguage_DE_instance;
}
function AppLanguage_EN_getInstance() {
  AppLanguage_initEntries();
  return AppLanguage_EN_instance;
}
function AppLanguage_EN_GB_getInstance() {
  AppLanguage_initEntries();
  return AppLanguage_EN_GB_instance;
}
function AppLanguage_EN_AU_getInstance() {
  AppLanguage_initEntries();
  return AppLanguage_EN_AU_instance;
}
function AppLanguage_FR_getInstance() {
  AppLanguage_initEntries();
  return AppLanguage_FR_instance;
}
function AppLanguage_IT_getInstance() {
  AppLanguage_initEntries();
  return AppLanguage_IT_instance;
}
function AppLanguage_ES_getInstance() {
  AppLanguage_initEntries();
  return AppLanguage_ES_instance;
}
function Diet_MEAT_getInstance() {
  Diet_initEntries();
  return Diet_MEAT_instance;
}
function Diet_FISH_getInstance() {
  Diet_initEntries();
  return Diet_FISH_instance;
}
function Diet_VEGETARIAN_getInstance() {
  Diet_initEntries();
  return Diet_VEGETARIAN_instance;
}
function Diet_VEGAN_getInstance() {
  Diet_initEntries();
  return Diet_VEGAN_instance;
}
function Cuisine_GERMAN_getInstance() {
  Cuisine_initEntries();
  return Cuisine_GERMAN_instance;
}
function Cuisine_EUROPE_EAST_getInstance() {
  Cuisine_initEntries();
  return Cuisine_EUROPE_EAST_instance;
}
function Cuisine_ITALIAN_getInstance() {
  Cuisine_initEntries();
  return Cuisine_ITALIAN_instance;
}
function Cuisine_MEDITERRANEAN_getInstance() {
  Cuisine_initEntries();
  return Cuisine_MEDITERRANEAN_instance;
}
function Cuisine_FRENCH_getInstance() {
  Cuisine_initEntries();
  return Cuisine_FRENCH_instance;
}
function Cuisine_SPANISH_getInstance() {
  Cuisine_initEntries();
  return Cuisine_SPANISH_instance;
}
function Cuisine_MIDDLE_EAST_getInstance() {
  Cuisine_initEntries();
  return Cuisine_MIDDLE_EAST_instance;
}
function Cuisine_INDIAN_getInstance() {
  Cuisine_initEntries();
  return Cuisine_INDIAN_instance;
}
function Cuisine_CHINESE_getInstance() {
  Cuisine_initEntries();
  return Cuisine_CHINESE_instance;
}
function Cuisine_JAPANESE_getInstance() {
  Cuisine_initEntries();
  return Cuisine_JAPANESE_instance;
}
function Cuisine_THAI_getInstance() {
  Cuisine_initEntries();
  return Cuisine_THAI_instance;
}
function Cuisine_MEXICAN_getInstance() {
  Cuisine_initEntries();
  return Cuisine_MEXICAN_instance;
}
function Cuisine_AMERICAN_getInstance() {
  Cuisine_initEntries();
  return Cuisine_AMERICAN_instance;
}
function Cuisine_AFRICAN_getInstance() {
  Cuisine_initEntries();
  return Cuisine_AFRICAN_instance;
}
//region block: post-declaration
protoOf(InternalHashMap).a5 = containsAllEntries;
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
NaturalOrderComparator_instance = new NaturalOrderComparator();
Companion_instance_9 = new Companion_9();
State_instance = new State();
UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
Companion_instance_10 = new Companion_10();
Companion_instance_11 = new Companion_11();
Companion_instance_12 = new Companion_12();
Companion_instance_13 = new Companion_13();
Companion_instance_14 = new Companion_14();
DAYS_instance = new DAYS();
TemporalAdjusters_instance = new TemporalAdjusters();
Companion_instance_16 = new Companion_16();
Math_instance = new Math_0();
//endregion
//region block: exports
export {
  setLanguage as setLanguage,
  foodFrom as foodFrom,
  english as english,
  spoken_0 as spoken,
  setResource as setResource,
  understand as understand,
  bookList as bookList,
  cuisineNames as cuisineNames,
  applianceNames as applianceNames,
  bookCheck as bookCheck,
  bookSteps as bookSteps,
  bookLines as bookLines,
  leftoverDays as leftoverDays,
  amountLeft as amountLeft,
  foodLabel as foodLabel,
  foodName as foodName,
  shelves as shelves,
  foodKinds as foodKinds,
  guesses as guesses,
  tidy_0 as tidy,
  forShopping as forShopping,
  saidDates as saidDates,
  foodKey as foodKey,
  placeNames as placeNames,
  usualPlace as usualPlace,
  useSoon as useSoon,
  stillGood as stillGood,
  openUntil as openUntil,
  openedIn as openedIn,
  readReceipt as readReceipt,
  readReceiptLines as readReceiptLines,
  ownLines as ownLines,
  dietOf as dietOf,
  weekNeeds as weekNeeds,
  fitsDiet as fitsDiet,
};
//endregion
