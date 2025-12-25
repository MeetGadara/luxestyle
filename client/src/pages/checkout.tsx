import { useCart } from "@/lib/cart-context";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";

const checkoutSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(2, "Name required"),
  lastName: z.string().min(2, "Name required"),
  address: z.string().min(5, "Address required"),
  city: z.string().min(2, "City required"),
  zip: z.string().min(3, "Zip required"),
  cardName: z.string().min(2, "Card name required"),
  cardNumber: z.string().min(16, "Invalid card number").max(19),
  expiry: z.string().min(5, "MM/YY"),
  cvc: z.string().min(3, "CVC required"),
});

export function Checkout() {
  const { total, clearCart } = useCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "", firstName: "", lastName: "", address: "", city: "", zip: "",
      cardName: "", cardNumber: "", expiry: "", cvc: ""
    }
  });

  async function onSubmit(values: z.infer<typeof checkoutSchema>) {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setIsSuccess(true);
    
    setTimeout(() => {
        clearCart();
        setLocation("/");
    }, 4000);
  }

  if (isSuccess) {
      return (
          <div className="h-screen flex flex-col items-center justify-center text-white bg-black">
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                className="text-green-500 mb-6"
              >
                  <CheckCircle2 size={80} />
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl font-serif mb-4"
              >
                  Payment Successful
              </motion.h1>
              <motion.p 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: 0.4 }}
                 className="text-white/50"
              >
                  Thank you for your order. Redirecting...
              </motion.p>
          </div>
      )
  }

  return (
    <div className="pt-32 pb-20 px-6 container mx-auto text-white">
      <h1 className="text-4xl font-serif mb-12 text-center">Secure Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {/* Form */}
        <div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg uppercase tracking-widest text-white/50 border-b border-white/10 pb-2 mb-6">Contact & Shipping</h3>
                
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input {...field} className="bg-transparent border-white/20" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="firstName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl><Input {...field} className="bg-transparent border-white/20" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="lastName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl><Input {...field} className="bg-transparent border-white/20" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl><Input {...field} className="bg-transparent border-white/20" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <div className="grid grid-cols-2 gap-4">
                   <FormField control={form.control} name="city" render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
                      <FormControl><Input {...field} className="bg-transparent border-white/20" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="zip" render={({ field }) => (
                    <FormItem>
                      <FormLabel>ZIP Code</FormLabel>
                      <FormControl><Input {...field} className="bg-transparent border-white/20" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <h3 className="text-lg uppercase tracking-widest text-white/50 border-b border-white/10 pb-2 mb-6">Payment</h3>
                 <FormField control={form.control} name="cardName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name on Card</FormLabel>
                      <FormControl><Input {...field} className="bg-transparent border-white/20" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="cardNumber" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Card Number</FormLabel>
                      <FormControl><Input {...field} className="bg-transparent border-white/20" placeholder="0000 0000 0000 0000" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="expiry" render={({ field }) => (
                        <FormItem>
                        <FormLabel>Expiry (MM/YY)</FormLabel>
                        <FormControl><Input {...field} className="bg-transparent border-white/20" placeholder="MM/YY" /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="cvc" render={({ field }) => (
                        <FormItem>
                        <FormLabel>CVC</FormLabel>
                        <FormControl><Input {...field} className="bg-transparent border-white/20" placeholder="123" /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )} />
                  </div>
              </div>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full py-4 bg-white text-black uppercase tracking-widest font-bold hover:bg-neutral-200 transition-colors mt-8 flex items-center justify-center gap-2"
              >
                {isProcessing ? <Loader2 className="animate-spin" /> : `Pay $${total.toLocaleString()}`}
              </button>
            </form>
          </Form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="bg-white/5 p-8 h-fit border border-white/10">
             <h3 className="text-xl font-serif mb-6">Order Summary</h3>
             <div className="flex justify-between border-t border-white/10 pt-4 text-xl font-serif">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
             </div>
             <p className="mt-8 text-sm text-white/40">
                Secure SSL Encrypted Transaction. <br/>
                We accept Visa, Mastercard, and American Express.
             </p>
        </div>
      </div>
    </div>
  );
}
