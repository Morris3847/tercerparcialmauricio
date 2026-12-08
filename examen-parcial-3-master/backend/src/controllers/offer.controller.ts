import  type { Request, Response } from "express";
import { Offer } from "../models/index.ts";
import { generateSixDigitCode } from "../utils/generateCode.util.ts";

export class OfferController {
    public async getOffer(req:Request, res: Response) {
    try {
      const isUsed = false;
      const offers = await Offer.findByPk(isUsed);
      res.status(200).json({
        data: offers
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createOffer(req:Request, res: Response) {
    try {
      const { name, discountPercentage } = req.body
      const code = await generateSixDigitCode();
      const isUsed = false;
      if(!name || !discountPercentage){
        res.status(400).json({message: "parameter missing"});
      }
      if(discountPercentage<1||discountPercentage>100||!Number.isInteger(discountPercentage)){
        res.status(400).json({message: "invalid parameter"});
      }
      const offer = await Offer.create(name, code, discountPercentage, isUsed);

      res.status(201).json({
        message: "Offer created succesfully", offer
      });
      
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}