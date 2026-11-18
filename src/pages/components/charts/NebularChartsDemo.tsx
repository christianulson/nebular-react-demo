import { AreaChart, BarChart, Card, DonutChart, LineChart, Sparkline } from '@nebular-react/core';
import React from 'react';

const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const series = [
  { name: 'Revenue', data: [12, 19, 14, 25, 22, 30] },
  { name: 'Costs', data: [8, 11, 9, 15, 13, 17] }
];

export function NebularChartsDemo() {
  return (
    <div className="row">
      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Line chart</Card.Header>
          <Card.Body>
            <LineChart labels={labels} series={series} ariaLabel="Revenue and costs by month" />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Area chart</Card.Header>
          <Card.Body>
            <AreaChart labels={labels} series={series} ariaLabel="Revenue and costs area chart" />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Bar chart</Card.Header>
          <Card.Body>
            <BarChart
              labels={['Q1', 'Q2', 'Q3', 'Q4']}
              series={[{ name: 'Revenue', data: [32, 48, 41, 60] }]}
              ariaLabel="Quarterly revenue"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Donut chart</Card.Header>
          <Card.Body>
            <DonutChart
              data={[
                { label: 'Direct', value: 60 },
                { label: 'Organic', value: 40 }
              ]}
              centerLabel="Total"
              ariaLabel="Traffic sources"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Sparkline</Card.Header>
          <Card.Body>
            <Sparkline data={[4, 8, 6, 12, 9, 14, 11]} area ariaLabel="Weekly users" />
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
