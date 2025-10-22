"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./ui/Button";
import Card from "./ui/Card";
import Input from "./ui/Input";

export default function ContributionModal({ isOpen, onClose, task, onContribute }) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;
    
    setLoading(true);
    try {
      await onContribute(task.id, parseInt(amount));
      setAmount("");
      onClose();
    } catch (error) {
      console.error("Contribution error:", error);
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [10, 25, 50, 100];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          style={{ backdropFilter: "blur(4px)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-primary mb-2" style={{
                  textShadow: "0 0 15px rgba(0, 255, 255, 0.5)"
                }}>
                  💰 Contribute to Task
                </h3>
                <p className="text-text-secondary">
                  {task?.name}
                </p>
              </div>

              {task && (
                <div className="mb-6 p-4 bg-background/50 border border-primary/30 rounded-xl">
                  <div className="flex justify-between items-center mb-3 text-sm text-text-secondary">
                    <span>Progress</span>
                    <span className="font-semibold text-text-primary">
                      {task.current_points} / {task.required_points} coins
                    </span>
                  </div>
                  <div className="w-full h-2 bg-surface rounded-full overflow-hidden border border-primary/20">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      style={{
                        width: `${Math.round((task.current_points / task.required_points) * 100)}%`,
                        boxShadow: "0 0 10px rgba(0, 255, 255, 0.5)"
                      }}
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.round((task.current_points / task.required_points) * 100)}%`
                      }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                  <div className="text-center mt-2 text-sm font-semibold text-primary" style={{
                    textShadow: "0 0 5px rgba(0, 255, 255, 0.5)"
                  }}>
                    {Math.round((task.current_points / task.required_points) * 100)}% Complete
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Contribution Amount (Coins)"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  min="1"
                  required
                />

                <div>
                  <p className="text-sm text-text-secondary mb-3">
                    Quick amounts:
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {quickAmounts.map((quickAmount) => (
                      <motion.button
                        key={quickAmount}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setAmount(quickAmount.toString())}
                        className="px-3 py-2 text-sm font-medium text-text-secondary bg-background border border-primary/30 rounded-lg hover:bg-primary/10 hover:border-primary hover:text-primary transition-all duration-200"
                        style={{
                          boxShadow: "0 0 5px rgba(0, 255, 255, 0.2)"
                        }}
                      >
                        {quickAmount} coins
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={onClose}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={loading || !amount || amount <= 0}
                    className="flex-1"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Contributing...
                      </>
                    ) : (
                      `💎 Contribute ${amount || 0} Coins`
                    )}
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
