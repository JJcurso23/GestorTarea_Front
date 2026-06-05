import { Injectable, signal, computed, inject, PLATFORM_ID } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { isPlatformBrowser } from "@angular/common";

interface AutoRespondeDTO {
    token: string;
    expira: string;
}
interface JwtPayload {
    sub: string;
    email: string;
    role?: string;
    exp: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

    private http = inject(HttpClient);
    private router = inject(Router);

    private platformId = inject(PLATFORM_ID)

    tokenEstaVencido(): boolean {
        const payload = this.payload();
        if (!payload) return true;
        // payload.exp está en segundos, Date.now() en milisegundos
        return payload.exp * 1000 < Date.now();
    }
    private _token = signal<string | null>(
        isPlatformBrowser(this.platformId) ? localStorage.getItem('token') : null
    );

    readonly payload = computed<JwtPayload | null>(() => {
        const token = this._token();
        if (!token) return null;
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch {
            return null;
        }    
    });

    readonly estaLogado = computed(() => !!this._token());
    readonly usuarioID = computed(() => this.payload()?.sub ?? null);
    readonly esAdmin = computed(() => this.payload()?.role === 'Admin');

    login(email: string, password: string){
        return this.http.post<AutoRespondeDTO>('/login', { email, password });
    }

    guardarToken(token: string){
        if(isPlatformBrowser(this.platformId)){
            localStorage.setItem('token', token);
        }
        
        this._token.set(token);
    }
    logout(){
        if (isPlatformBrowser(this.platformId)){
            localStorage.removeItem('token');
        }
        
        this._token.set(null);
        this.router.navigate(['/login']);
    }
    getToken() { return this._token(); }
    

}