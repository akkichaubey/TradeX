const ANGEL_BASE_URL = 'https://apiconnect.angelbroking.com';

export class AngelAPI {
  private sessionToken: string | null = null;
  private clientId: string | null = null;

  async login(clientId: string, password: string, apiKey: string): Promise<boolean> {
    try {
      // This is a simplified version - actual implementation will use Angel One's login API
      const response = await fetch(`${ANGEL_BASE_URL}/rest/auth/angelbroking/user/v1/loginByPassword`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-UserType': 'USER',
          'X-SourceID': 'WEB',
          'X-ClientLocalIP': '127.0.0.1',
          'X-ClientPublicIP': '127.0.0.1',
          'X-MACAddress': '00:00:00:00:00:00',
          'X-PrivateKey': apiKey
        },
        body: JSON.stringify({
          clientcode: clientId,
          password: password
        })
      });

      if (response.ok) {
        const data = await response.json();
        this.sessionToken = data.data?.jwtToken;
        this.clientId = clientId;
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  }

  getSessionToken(): string | null {
    return this.sessionToken;
  }

  getClientId(): string | null {
    return this.clientId;
  }

  logout(): void {
    this.sessionToken = null;
    this.clientId = null;
  }
}

export const angelAPI = new AngelAPI();