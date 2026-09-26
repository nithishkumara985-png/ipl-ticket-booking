import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kaecddkgdkfxbhxgemvy.supabase.co";
const supabaseKey = "sb_publishable_2iAu82lSiX5dpCRpbEr5Fw_YAZ6Pooq";

export const supabase = createClient(supabaseUrl, supabaseKey);