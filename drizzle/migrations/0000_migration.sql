CREATE TABLE public.admission_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL CHECK (char_length(student_name) BETWEEN 2 AND 100),
  parent_name text NOT NULL CHECK (char_length(parent_name) BETWEEN 2 AND 100),
  phone text NOT NULL CHECK (phone ~ '^[0-9+\-\s()]{7,20}$'),
  email text CHECK (email IS NULL OR char_length(email) <= 255),
  class_level smallint NOT NULL CHECK (class_level BETWEEN 5 AND 10),
  contact_method text NOT NULL CHECK (contact_method IN ('phone', 'whatsapp', 'email')),
  message text CHECK (message IS NULL OR char_length(message) <= 1000),
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.admission_enquiries TO anon, authenticated;
GRANT ALL ON public.admission_enquiries TO service_role;

ALTER TABLE public.admission_enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an admission enquiry"
ON public.admission_enquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (status = 'new');

CREATE INDEX admission_enquiries_created_at_idx ON public.admission_enquiries (created_at DESC);