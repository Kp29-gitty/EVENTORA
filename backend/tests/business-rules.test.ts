import { describe,it,expect } from 'vitest';
// Pure domain tests: keep the rules independently testable from HTTP/database adapters.
function validateTicketCount(tickets:number,seats:number){if(!Number.isInteger(tickets)||tickets<1)return 'INVALID_QUANTITY';if(tickets>seats)return 'INSUFFICIENT_SEATS';return 'OK';}
function canCancel(status:string,eventStartsAt:Date,now:Date){if(status==='CANCELLED')return 'ALREADY_CANCELLED';if(eventStartsAt<=now)return 'EVENT_STARTED';return 'OK';}
describe('ticket booking business rules',()=>{
 it('accepts a positive whole number within availability',()=>expect(validateTicketCount(2,5)).toBe('OK'));
 it('rejects zero, negative and fractional quantities',()=>{expect(validateTicketCount(0,5)).toBe('INVALID_QUANTITY');expect(validateTicketCount(-1,5)).toBe('INVALID_QUANTITY');expect(validateTicketCount(1.5,5)).toBe('INVALID_QUANTITY')});
 it('rejects a booking larger than available seats',()=>expect(validateTicketCount(6,5)).toBe('INSUFFICIENT_SEATS'));
 it('allows cancellation before event start',()=>expect(canCancel('CONFIRMED',new Date('2030-01-01'),new Date('2029-01-01'))).toBe('OK'));
 it('rejects cancellation after event start',()=>expect(canCancel('CONFIRMED',new Date('2020-01-01'),new Date('2021-01-01'))).toBe('EVENT_STARTED'));
 it('rejects duplicate cancellation',()=>expect(canCancel('CANCELLED',new Date('2030-01-01'),new Date('2029-01-01'))).toBe('ALREADY_CANCELLED'));
});
