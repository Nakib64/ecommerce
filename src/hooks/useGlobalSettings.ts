import { useQuery } from '@tanstack/react-query';
import { getSettings } from '@/lib/api'; 
import { UI_STRINGS } from '@/constants/ui';
import { GlobalSettings } from '@/types';

export function useGlobalSettings() {
  return useQuery({
    queryKey: ['globalSettings'],
    queryFn: async () => {
      const apiData = await getSettings().catch(() => null);
      
      const ui = apiData?.ui_strings || {};
      
      return {
        logo: {
          text: "HYPE FLY",
          subtext: "India",
          href: "/",
          image_url: apiData?.logo_url
        },
        footer: {
          ...UI_STRINGS.footer,
          columns: apiData?.footer_columns || UI_STRINGS.footer.columns,
          address: apiData?.footer_address || {},
          socials: apiData?.social_links || { facebook: '', instagram: '', twitter: '' },
        },
        topBar: {
          message: apiData?.topbar_text || "Welcome to Hype Fly!",
          href: "/collections/all"
        },
        cart: {
          ...UI_STRINGS.cart,
          emptyMessage: ui.cart_empty || UI_STRINGS.cart.emptyMessage
        },
        auth: UI_STRINGS.auth,
        dashboard: {
          ...UI_STRINGS.dashboard,
          welcome: ui.dashboard_welcome || UI_STRINGS.dashboard.welcome
        },
        policy_content: apiData?.policy_content || {},
        ui: {
          navbar_bg: apiData?.navbar_bg_color || "#ffffff",
          sale: "SALE",
          priceFrom: "from",
          strings: ui
        }
      };
    },
    staleTime: 1000 * 60 * 60, // 1 hour for global config
    gcTime: 1000 * 60 * 60 * 2, // 2 hours
  });
}
