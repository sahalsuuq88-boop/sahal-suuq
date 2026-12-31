"use client";

import { useEffect, useState } from "react";
import { Loader2, Package, User, MapPin } from "lucide-react";
import useOrders from "../../../hook/useOrders";

export function OrderDetails({ orderId }) {
  const { getOne } = useOrders();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) return;

    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getOne(orderId);

        const orderData =
          response?.order ||
          response?.data?.order ||
          response?.data ||
          response;

        if (!orderData?._id) {
          throw new Error("Order details not found.");
        }

        console.log("ORDER ID:", orderData._id);
        console.log("ORDER ITEMS:", orderData.orderItems);
        console.log("FIRST ITEM:", orderData.orderItems?.[0]);

        setOrder(orderData);
      } catch (err) {
        console.error("Fetch order details error:", err);

        setError(
          err?.response?.data?.message ||
          err.message ||
          "Unable to load order details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0B3B24]" />
        <p className="mt-3 text-sm text-gray-500">
          Loading order details...
        </p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="rounded-xl bg-white p-8 text-center">
        <p className="font-semibold text-red-600">
          {error || "Order not found"}
        </p>
      </div>
    );
  }

  const customer =
    order.user?.name ||
    order.shippingAddress?.fullName ||
    "Guest";

  const email =
    order.user?.email ||
    order.shippingAddress?.email ||
    "No email";

  const address = order.shippingAddress || {};

  const addressText =
    typeof address === "string"
      ? address
      : [
        address.street,
        address.address,
        address.city,
        address.state,
        address.country,
      ]
        .filter(Boolean)
        .join(", ");

  const items =
    order.orderItems ||
    order.items ||
    order.products ||
    [];


  const getProductName = (item) => {
    const product = item?.productId || item?.product || null;

    return (
      product?.name ||
      product?.title ||
      item?.name ||
      item?.productName ||
      "Product"
    );
  };

  const getQuantity = (item) =>
    Number(item.quantity ?? item.qty ?? 1);

  const getPrice = (item) => {
    const product =
      item?.productId ||
      item?.product ||
      null;

    return Number(
      item?.price ??
      product?.price ??
      item?.unitPrice ??
      0
    );
  };


  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

      {/* LEFT */}
      <div className="space-y-4 lg:col-span-2">

        {/* ORDER INFO */}
        <div className="space-y-3 rounded-xl border border-[#EEEEEE] bg-white p-5">
          <h2 className="font-bold text-[#222]">
            Order Information
          </h2>

          <p className="text-sm">
            <b>Order ID:</b> {order._id}
          </p>

          <p className="text-sm">
            <b>Date:</b>{" "}
            {order.createdAt
              ? new Date(order.createdAt).toLocaleString()
              : "No date"}
          </p>

          <p className="text-sm">
            <b>Status:</b>{" "}
            <span className="font-semibold text-[#0B3B24]">
              {order.status || "Pending"}
            </span>
          </p>

          <p className="text-sm">
            <b>Payment:</b>{" "}
            {order.paymentStatus || "Pending"}
          </p>
        </div>

        {/* PRODUCTS */}
        <div className="rounded-xl border border-[#EEEEEE] bg-white p-5">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-[#222]">
            <Package size={19} />
            Ordered Products
          </h2>

          {items.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {items.map((item, index) => (
                <div
                  key={
                    item.productId?._id ||
                    item.product?._id ||
                    item._id ||
                    index
                  }
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <img
                    src={item.imageUrl || item.productId?.imageUrl || "/placeholder.png"}
                    alt={getProductName(item)}
                    className="h-16 w-16 rounded-lg border object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#222]">
                      {getProductName(item)}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Quantity: {getQuantity(item)}
                    </p>
                  </div>

                  <p className="text-sm font-bold text-[#2D2417]">
                    $
                    {(getPrice(item) * getQuantity(item)).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-5 text-sm text-gray-500">
              No product information found for this order.
            </p>
          )}
        </div>
      </div>

      {/* RIGHT */}
      <div className="space-y-4">

        {/* CUSTOMER */}
        <div className="space-y-3 rounded-xl border border-[#EEEEEE] bg-white p-5">
          <h2 className="flex items-center gap-2 font-bold text-[#222]">
            <User size={19} />
            Customer
          </h2>

          <p className="text-sm font-semibold">{customer}</p>

          <p className="break-all text-sm text-gray-500">
            {email}
          </p>

          {order.shippingAddress?.phone && (
            <p className="text-sm text-gray-500">
              {order.shippingAddress.phone}
            </p>
          )}
        </div>

        {/* ADDRESS */}
        <div className="space-y-3 rounded-xl border border-[#EEEEEE] bg-white p-5">
          <h2 className="flex items-center gap-2 font-bold text-[#222]">
            <MapPin size={19} />
            Shipping Address
          </h2>

          <p className="text-sm leading-6 text-gray-600">
            {addressText || "No shipping address available"}
          </p>
        </div>

        {/* SUMMARY */}
        <div className="space-y-3 rounded-xl border border-[#EEEEEE] bg-white p-5">
          <h2 className="font-bold text-[#222]">
            Order Summary
          </h2>

          <p className="flex justify-between text-sm">
            <span className="text-gray-500">Total</span>

            <span className="font-bold text-[#0B3B24]">
              ${Number(order.totalPrice || 0).toFixed(2)}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}