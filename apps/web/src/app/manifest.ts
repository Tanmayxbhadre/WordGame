import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'WordShift',
    short_name: 'WordShift',
    description: 'Real-time 1v1 word transformation duel',
    start_url: '/',
    display: 'standalone',
    background_color: '#14161F',
    theme_color: '#FF7A59',
  };
}
