/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2) {
  const l3 = new ListNode();
  let current1 = l1;
  let current2 = l2;
  let current3 = l3;
  let carry = 0;
  const MAX_ONE_DIGIT_NUMBER = 9;
  const CARRY_AMOUNT = 1;
  const DECIMAL_BASE = 10;

  while (current1 || current2) {
    if (!current1) {
      let currentSum = current2.val + carry;
      carry = 0;

      if (currentSum > MAX_ONE_DIGIT_NUMBER) {
        carry = CARRY_AMOUNT;
        currentSum = currentSum - DECIMAL_BASE;
      }

      current3.next = new ListNode(currentSum);
      current3 = current3.next;
      current2 = current2.next;
      continue;
    }

    if (!current2) {
      let currentSum = current1.val + carry;
      carry = 0;

      if (currentSum > MAX_ONE_DIGIT_NUMBER) {
        carry = CARRY_AMOUNT;
        currentSum = currentSum - DECIMAL_BASE;
      }

      current3.next = new ListNode(currentSum);
      current3 = current3.next;
      current1 = current1.next;
      continue;
    }

    let currentSum = current1.val + current2.val + carry;
    carry = 0;

    if (currentSum > MAX_ONE_DIGIT_NUMBER) {
      carry = CARRY_AMOUNT;
      currentSum = currentSum - DECIMAL_BASE;
    }

    current3.next = new ListNode(currentSum);
    current3 = current3.next;
    current1 = current1.next;
    current2 = current2.next;
  }

  if (carry > 0) {
    current3.next = new ListNode(carry);
  }

  return l3.next;
};
