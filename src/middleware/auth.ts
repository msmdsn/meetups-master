import passport from "passport";
import { ExtractJwt, Strategy } from "passport-jwt"
import type { UsersService } from "../services/users.js";

const initAuth = (usersService: UsersService, secret: string) => {
    const strategy = new Strategy({
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: secret
    }, async ({ id }: { id: string }, done) => {
        try {
            const user = await usersService.getUser(id);
            if (!user) return done(null, false);

            const { password: _, ...safeUser } = user;
            return done(null, safeUser);
        } catch (error) {
            return done(error);
        }
    })
    
    passport.use(strategy);
} 

const withAuth = passport.authenticate("jwt", { session: false });

export { initAuth, withAuth };