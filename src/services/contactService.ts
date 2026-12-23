export interface SendContactMessagePayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SendContactMessageResult {
  success: boolean;
  error?: string;
}

export async function sendContactMessage(
  payload: SendContactMessagePayload
): Promise<SendContactMessageResult> {
  try {
    const { supabase } = await import('@/integrations/supabase/client');
    const fullMessage = payload.subject.trim()
      ? `Subject: ${payload.subject.trim()}\n\n${payload.message.trim()}`
      : payload.message.trim();

    const { data, error } = await supabase.functions.invoke('send-contact-email', {
      body: {
        name: payload.name.trim(),
        email: payload.email.trim(),
        message: fullMessage,
      },
    });

    if (error) {
      return { success: false, error: error.message || 'Failed to dispatch contact message' };
    }

    if (data && (data.success === false || data.error)) {
      return { success: false, error: data.error || 'Failed to dispatch email.' };
    }

    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'An unexpected error occurred while sending your message',
    };
  }
}
