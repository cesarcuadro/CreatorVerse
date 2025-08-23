import { createClient } from "@supabase/supabase-js";

const URL = 'https://ahfemnrhhyevbfmrkjgk.supabase.co';

const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFoZmVtbnJoaHlldmJmbXJramdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5NzgwNTQsImV4cCI6MjA3MTU1NDA1NH0.swZ4j4xF5ML1c3xvFZy5xYZF-Q9j7M_Gh54CBAnIZ6A';

export const supabase = createClient(URL, API_KEY);//localhost:5173/