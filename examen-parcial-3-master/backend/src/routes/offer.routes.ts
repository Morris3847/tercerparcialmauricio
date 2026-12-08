import { Router } from "express";
import { OfferController } from "../controllers/offer.controller.ts";

const userController = new OfferController();

export class OfferRoutes {
    static get router(): Router {
        const router = Router();
        const offerController = new OfferController;

        router.get('/', offerController.getOffer);
        router.post('/', offerController.createOffer);

        return router;
    }
}   
