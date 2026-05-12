import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://kimnoefpmozcgcwbnkrm.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjMxMDc1YWQ3LWY0MTctNDY2Yy1hN2I4LWY2NGYyM2MwYTU0NSJ9.eyJwcm9qZWN0SWQiOiJraW1ub2VmcG1vemNnY3dibmtybSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzcxODU3MDc0LCJleHAiOjIwODcyMTcwNzQsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.w3xiI0DMOoF3g1O3zaQHBRDITpricgLeXKdbrwKfPCs';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };