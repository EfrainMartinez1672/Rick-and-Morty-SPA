/**
 * Servicio API Rick and Morty
 */
import httpClient from './httpClient.js';

/**
 * Obtiene información dinámica (personajes, episodios, locaciones).
 *
 * @param {string} info 
 * @returns {Promise<Array>}
 */
export async function getInfo(info) { // 1. Cambiamos el nombre y agregamos el parámetro
    try {
        let response; // 2. Declaramos la variable vacía primero
        
        switch (info) {
            case 'character':
                response = await httpClient.get('/character');
                break;
            case 'episode':
                response = await httpClient.get('/episode');
                break;
            case 'locations':
                response = await httpClient.get('/location');
                break;
            default:
                throw Error('Error loading info API.');
        }

        // 3. El return va AL FINAL, después de que el switch hizo su trabajo
        return response.data.results; 
        
    } catch (error) {
        console.error(error);
        return [];
    }
}