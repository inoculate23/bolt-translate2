import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function usePurchase(userId: string | undefined) {
  const [hasPurchased, setHasPurchased] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setHasPurchased(false);
      setLoading(false);
      return;
    }

    const checkPurchase = async () => {
      try {
        const { data, error } = await supabase
          .from('purchases')
          .select('id')
          .eq('user_id', userId)
          .eq('status', 'completed')
          .maybeSingle();

        if (error && error.code !== 'PGRST116') {
          console.error('Error checking purchase:', error);
        }

        setHasPurchased(!!data);
      } catch (error) {
        console.error('Error checking purchase:', error);
        setHasPurchased(false);
      } finally {
        setLoading(false);
      }
    };

    checkPurchase();
  }, [userId]);

  return { hasPurchased, loading };
}
