/**
 * Travellers for checkout's "Fill sample data" button, enough of each type for nine people. Ages, not birth years, so
 * the sample still fits its traveller type whenever the trip is (src/lib/sample-traveller.ts works the dates out).
 */
type Sample = { title: 'mr' | 'mrs'; first: string; last: string; age: number; /** Birthday, month-day. */ day: string; passport: string }

export const sampleTravellers: Record<'adult' | 'child' | 'infant', Sample[]> = {
  adult: [
    { title: 'mr', first: 'ALI', last: 'HASSAN', age: 36, day: '04-12', passport: 'A12345678' },
    { title: 'mrs', first: 'ZAINAB', last: 'HASSAN', age: 33, day: '09-02', passport: 'A87654321' },
    { title: 'mr', first: 'OMAR', last: 'HASSAN', age: 28, day: '01-17', passport: 'A11223344' },
    { title: 'mrs', first: 'SARA', last: 'HASSAN', age: 25, day: '06-05', passport: 'A22334455' },
    { title: 'mr', first: 'KARRAR', last: 'HASSAN', age: 41, day: '11-23', passport: 'A33445566' },
    { title: 'mrs', first: 'HUDA', last: 'HASSAN', age: 39, day: '02-08', passport: 'A44556677' },
    { title: 'mr', first: 'SALIM', last: 'HASSAN', age: 62, day: '07-01', passport: 'A55667788' },
    { title: 'mrs', first: 'LAYLA', last: 'HASSAN', age: 58, day: '10-14', passport: 'A66778899' },
    { title: 'mr', first: 'AHMED', last: 'HASSAN', age: 19, day: '05-30', passport: 'A77889911' },
  ],
  child: [
    { title: 'mr', first: 'YOUSIF', last: 'HASSAN', age: 10, day: '03-21', passport: 'A23456789' },
    { title: 'mrs', first: 'MARYAM', last: 'HASSAN', age: 7, day: '07-08', passport: 'A34567891' },
    { title: 'mr', first: 'HAIDAR', last: 'HASSAN', age: 5, day: '12-02', passport: 'A81234567' },
    { title: 'mrs', first: 'FATIMA', last: 'HASSAN', age: 9, day: '08-19', passport: 'A82345671' },
    { title: 'mr', first: 'ADAM', last: 'HASSAN', age: 4, day: '01-26', passport: 'A83456712' },
    { title: 'mrs', first: 'DIMA', last: 'HASSAN', age: 6, day: '05-11', passport: 'A84567123' },
    { title: 'mr', first: 'RAMI', last: 'HASSAN', age: 8, day: '09-30', passport: 'A85671234' },
    { title: 'mrs', first: 'TALA', last: 'HASSAN', age: 3, day: '04-04', passport: 'A86712345' },
  ],
  infant: [
    { title: 'mrs', first: 'JANA', last: 'HASSAN', age: 1, day: '05-01', passport: 'A45678912' },
    { title: 'mr', first: 'ZAID', last: 'HASSAN', age: 1, day: '05-01', passport: 'A45678913' },
    { title: 'mrs', first: 'MINA', last: 'HASSAN', age: 1, day: '08-15', passport: 'A91234567' },
    { title: 'mr', first: 'SAIF', last: 'HASSAN', age: 1, day: '02-20', passport: 'A92345671' },
    { title: 'mrs', first: 'LANA', last: 'HASSAN', age: 1, day: '11-09', passport: 'A93456712' },
    { title: 'mr', first: 'RAYAN', last: 'HASSAN', age: 1, day: '03-13', passport: 'A94567123' },
    { title: 'mrs', first: 'NADA', last: 'HASSAN', age: 1, day: '06-27', passport: 'A95671234' },
    { title: 'mr', first: 'ANAS', last: 'HASSAN', age: 1, day: '10-06', passport: 'A96712345' },
  ],
}
