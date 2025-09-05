'use client';

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Calendar, Brain, Heart } from 'lucide-react';
import { InsightCard } from './InsightCard';

// Mock data for demonstration
const dreamFrequencyData = [
  { name: 'Mon', dreams: 2 },
  { name: 'Tue', dreams: 1 },
  { name: 'Wed', dreams: 3 },
  { name: 'Thu', dreams: 2 },
  { name: 'Fri', dreams: 4 },
  { name: 'Sat', dreams: 3 },
  { name: 'Sun', dreams: 2 },
];

const emotionalTrendData = [
  { name: 'Week 1', positive: 65, negative: 35 },
  { name: 'Week 2', positive: 70, negative: 30 },
  { name: 'Week 3', positive: 60, negative: 40 },
  { name: 'Week 4', positive: 75, negative: 25 },
];

export function DreamPatterns() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
          <Brain className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Dream Patterns</h2>
        <p className="text-text-secondary">Insights into your subconscious patterns</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <InsightCard
          title="Total Dreams"
          value="9,559"
          subtitle="52 this week"
          icon={<Calendar className="w-4 h-4" />}
        />
        <InsightCard
          title="Weekly Avg"
          value="9.7"
          subtitle="18% increase"
          icon={<TrendingUp className="w-4 h-4" />}
          variant="pattern"
        />
        <InsightCard
          title="Most Common"
          value="Flying"
          subtitle="24% of dreams"
          icon={<Brain className="w-4 h-4" />}
        />
        <InsightCard
          title="Emotional Tone"
          value="Positive"
          subtitle="75% positive"
          icon={<Heart className="w-4 h-4" />}
          variant="pattern"
        />
      </div>

      {/* Dream Frequency Chart */}
      <div className="pattern-visualization">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Dream Frequency</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dreamFrequencyData}>
              <defs>
                <linearGradient id="dreamGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(204, 70%, 53%)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(204, 70%, 53%)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(0, 0%, 75%)', fontSize: 12 }}
              />
              <YAxis hide />
              <Area
                type="monotone"
                dataKey="dreams"
                stroke="hsl(204, 70%, 53%)"
                strokeWidth={2}
                fill="url(#dreamGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Emotional Trends */}
      <div className="pattern-visualization">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Emotional Trends</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={emotionalTrendData}>
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(0, 0%, 75%)', fontSize: 12 }}
              />
              <YAxis hide />
              <Line
                type="monotone"
                dataKey="positive"
                stroke="hsl(171, 53%, 58%)"
                strokeWidth={2}
                dot={{ fill: 'hsl(171, 53%, 58%)', strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="negative"
                stroke="hsl(0, 70%, 60%)"
                strokeWidth={2}
                dot={{ fill: 'hsl(0, 70%, 60%)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span className="text-sm text-text-secondary">Positive</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <span className="text-sm text-text-secondary">Negative</span>
          </div>
        </div>
      </div>

      {/* Common Themes */}
      <div className="pattern-visualization">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Common Themes</h3>
        <div className="space-y-3">
          {[
            { theme: 'Flying', percentage: 24, color: 'bg-primary' },
            { theme: 'Water', percentage: 18, color: 'bg-accent' },
            { theme: 'Family', percentage: 15, color: 'bg-purple-500' },
            { theme: 'Work', percentage: 12, color: 'bg-orange-500' },
            { theme: 'Animals', percentage: 8, color: 'bg-green-500' },
          ].map((item) => (
            <div key={item.theme} className="flex items-center justify-between">
              <span className="text-text-primary font-medium">{item.theme}</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color} transition-all duration-300`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-text-secondary w-8">{item.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
