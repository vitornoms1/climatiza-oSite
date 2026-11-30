import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Auralis Clima | Ar-condicionado',
        short_name: 'Auralis Clima',
        description: 'Modelo de site de climatização.',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#1c397f',
        lang: 'pt-BR',
    };
}
