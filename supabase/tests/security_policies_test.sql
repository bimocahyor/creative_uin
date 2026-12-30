-- CREATIVE UIN: policy inventory smoke tests.
-- Run with: supabase test db
-- These checks ensure that each protected table has exactly the policy names
-- expected by the starter schema. They do not replace end-to-end permission tests.

begin;

select plan(7);

select policies_are(
  'public',
  'staff_roles',
  array['staff can read own role'],
  'staff_roles exposes only the own-role read policy'
);

select policies_are(
  'public',
  'books',
  array['public reads published books', 'staff manages books'],
  'books has public-published and editor policies'
);

select policies_are(
  'public',
  'journals',
  array['public reads published journals', 'staff manages journals'],
  'journals has public-published and editor policies'
);

select policies_are(
  'public',
  'journal_articles',
  array['public reads published articles', 'staff manages articles'],
  'journal_articles has public-published and editor policies'
);

select policies_are(
  'public',
  'merchandise',
  array['public reads published merchandise', 'staff manages merchandise'],
  'merchandise has public-published and editor policies'
);

select policies_are(
  'public',
  'announcements',
  array['public reads published announcements', 'staff manages announcements'],
  'announcements has public-published and editor policies'
);

select policies_are(
  'public',
  'publication_submissions',
  array[
    'users submit publications',
    'submitters and staff read submissions',
    'staff reviews submissions'
  ],
  'publication_submissions has submitter and reviewer policies'
);

select * from finish();

rollback;
