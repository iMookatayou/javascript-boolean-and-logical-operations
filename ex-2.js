// Exercise #2: Promotion Conditions

// Start coding here
let lastMonthPaidMoreThan4000;
let isWeekday = "monday" || "thesday" || "wednesday" || "thurday" || "friday";
let hasBoughtProductFromITCategory;
let hasAttendedDiscountEvent;
let isPlatinum = "Gold";

let hasPromotion;

lastMonthPaidMoreThan4000 = 4001;
isWeekday = "friday";
hasBoughtProductFromITCategory = false;
hasAttendedDiscountEvent = true;
isPlatinum = false;

hasPromotion =
  (lastMonthPaidMoreThan4000 > 4001 &&
    isWeekday &&
    !hasBoughtProductFromITCategory &&
    !hasAttendedDiscountEvent) ||
  isPlatinum;
console.log(hasPromotion);
