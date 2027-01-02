import { CheckCircle, Package, Truck, XCircle } from 'lucide-react';

export interface VendorOrderItem {
  id: string;
  product: string;
  customer: string;
  amount: string;
  status: string;
  date: string;
  started?: string;
}

export default function VendorOrders({
  orders,
  onUpdateStatus,
}: {
  orders: VendorOrderItem[];
  onUpdateStatus: (index: number, status: string) => void;
}) {
  return (
    <section className="vendor-panel">
      <div className="panel-head">
        <div>
          <h2>Orders received by you</h2>
          <p>{orders.length} total orders</p>
        </div>
      </div>
      <p className="muted">
        Accept or cancel received orders. Start delivery to record the delivery date for the customer.
      </p>
      {orders.map((o, i) => (
        <div className="vendor-order" key={o.id}>
          <Package />
          <div>
            <b>{o.id}</b>
            <h3>{o.product}</h3>
            <small>
              {o.customer} · {o.date} · {o.amount}
            </small>
            {o.started && (
              <small className="success">
                <Truck size={14} /> Delivery started {o.started}
              </small>
            )}
          </div>
          <strong>{o.status}</strong>
          <div>
            {o.status === 'Received' && (
              <>
                <button type="button" className="accept" onClick={() => onUpdateStatus(i, 'Accepted')}>
                  <CheckCircle />
                  Accept
                </button>
                <button type="button" className="reject" onClick={() => onUpdateStatus(i, 'Cancelled')}>
                  <XCircle />
                  Cancel
                </button>
              </>
            )}
            {o.status === 'Accepted' && (
              <button type="button" className="accept" onClick={() => onUpdateStatus(i, 'Shipped')}>
                <Truck />
                Start delivery
              </button>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
