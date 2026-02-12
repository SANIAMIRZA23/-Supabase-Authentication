import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

let SUPABASE_URL = "https://gyfvbuunpszhcpsdurob.supabase.co"
let SUPABASE_ANON_KEY = "sb_publishable_5GK0W0SXFNsxBMsYhcrpow_ocEmAMVo";
var supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase

