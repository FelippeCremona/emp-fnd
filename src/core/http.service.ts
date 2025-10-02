import { environment } from "./environment";

export class HttpService {

  public async post (url: string, options = {}): Promise<any> {

    const response = await fetch(environment.apiUri + url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: options ? JSON.stringify(options) : null, });


      if (!response.ok) {
        const errorBody = await response.json(); // ou response.json() se tiver certeza que é JSON
        alert(`Erro na requisição (${response.status}): ${errorBody.message}`)
        return null;
      }

      return response.json();

  };

  public async get (url: string): Promise<any> {

    const response = await fetch(environment.apiUri + url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorBody = await response.json(); // ou response.json() se tiver certeza que é JSON
      alert(`Erro na requisição (${response.status}): ${errorBody.message}`)
      return null;
    }

    return response.json();
  }

  public async delete (url: string, options = {}): Promise<any> {

    const response = await fetch(environment.apiUri + url, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },

      body: options ? JSON.stringify(options) : null,
    });

    if (!response.ok) {
      const errorBody = await response.json();
      alert(`Erro na requisição (${response.status}): ${errorBody.message}`)
      return null;
    }

  }

}
